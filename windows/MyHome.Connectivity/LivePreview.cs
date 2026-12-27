using System.Runtime.CompilerServices;
using System.Threading.Channels;

namespace MyHome.Connectivity;

/// One stream per viewer and edited item. Publish complete, immutable snapshots
/// with value equality. Never use for commands, events or committed revisions.
public sealed class LivePreview<T> where T : notnull
{
    private readonly Channel<T> pending = Channel.CreateBounded<T>(
        new BoundedChannelOptions(1)
        {
            SingleReader = true,
            FullMode = BoundedChannelFullMode.DropOldest
        });
    private int started;

    public bool Publish(T snapshot) => pending.Writer.TryWrite(snapshot);

    public void Complete() => pending.Writer.TryComplete();

    // The consumer requests the next snapshot only when ready to send it.
    public async IAsyncEnumerable<T> ReadAsync(
        [EnumeratorCancellation] CancellationToken cancellation = default)
    {
        if (Interlocked.Exchange(ref started, 1) != 0)
            throw new InvalidOperationException("Each preview has one consumer.");

        T? previous = default;
        bool yielded = false;
        try
        {
            await foreach (var snapshot in pending.Reader.ReadAllAsync(cancellation).ConfigureAwait(false))
            {
                cancellation.ThrowIfCancellationRequested();
                if (yielded && EqualityComparer<T>.Default.Equals(previous, snapshot))
                    continue;

                previous = snapshot;
                yielded = true;
                yield return snapshot;
            }
        }
        finally
        {
            Complete();
            pending.Reader.TryRead(out _);
        }
    }
}
