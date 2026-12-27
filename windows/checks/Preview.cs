#:property PublishAot=false
#:project ../MyHome.Connectivity/MyHome.Connectivity.csproj
using MyHome.Connectivity;

static void Check(bool success, string message)
{
    if (!success) throw new Exception(message);
}

var preview = new LivePreview<int>();
await using var reader = preview.ReadAsync().GetAsyncEnumerator();
preview.Publish(0);
Check(await reader.MoveNextAsync() && reader.Current == 0, "Default value lost");
for (int i = 1; i <= 10000; i++) Check(preview.Publish(i), "Writer blocked");
Check(await reader.MoveNextAsync() && reader.Current == 10000, "Stale preview");
preview.Publish(10000);
preview.Complete();
Check(!await reader.MoveNextAsync(), "Duplicate delivered");
Check(!preview.Publish(1), "Closed stream accepted an update");

using var stop = new CancellationTokenSource();
var session = new LivePreview<string>();
await using var idle = session.ReadAsync(stop.Token).GetAsyncEnumerator();
var waiting = idle.MoveNextAsync();
stop.Cancel();
try
{
    await waiting;
    throw new Exception("Cancellation ignored");
}
catch (OperationCanceledException) when (stop.IsCancellationRequested) { }
Check(!session.Publish("late"), "Cancelled stream still open");
Console.WriteLine("Preview checks passed");
