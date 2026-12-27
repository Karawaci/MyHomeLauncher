# MyHome

Development starts with a Windows desktop application and an Android viewer for testing MyProfile layouts on a phone.

## Live preview

The first Windows component handles temporary previews. Use one stream per viewer and edited item. Send a complete immutable snapshot after each edit. The reader takes the latest pending snapshot when ready and skips equal values. This keeps slow viewers from delaying editing. A new session needs a fresh snapshot.

Keep saved changes and commands on a separate reliable path. Cancel the reader when the viewer disconnects. Network transport and both user interfaces are still pending.

Run the standalone check from the repository root with a current .NET 10 SDK.

```sh
dotnet run --file windows/checks/Preview.cs
```
