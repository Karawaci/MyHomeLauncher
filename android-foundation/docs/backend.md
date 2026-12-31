# MyHomeLawnLauncher backend

**Proposed implementation for the current [prototype](../dashboard/index.html).** Start with one Lawnchair-based Android application. Its Kotlin code owns configuration, presence, card data, themes and assistant requests locally. No server, sign-in or model download should be required to open Home. The browser prototype remains a design reference with its own local storage.

## Ownership

Lawnchair handles the HOME activity, app discovery, launch intents, profiles, drawer and fallback UI. Android owns the status and navigation bars. Mount one Compose surface between the system insets. Keep greeting, dashboard buttons and one app row fixed. Reserve the middle for a horizontally paged dashboard with one vertical scroll owner per page. Suppress the extra dock on this surface.

~~~mermaid
flowchart TD
  UI[Lawnchair and Compose] -->|observe| VM[HomeViewModel]
  UI -->|edits| Draft[Settings draft]
  Draft -->|validated save| Config[Configuration repository]
  VM --> Config
  VM --> Presence[Presence repository]
  VM --> Cards[Card registry]
  Cards --> Sources[Data repositories]
  VM --> Theme[Theme repository]
  UI --> Assistant[Chat and briefing]
  Assistant --> Sources
  Assistant --> Actions[Authorized actions]
  Actions --> Sources
  Sources --> Adapters[Android and optional remote adapters]
~~~

Arrows show dependencies. Updates flow back through Kotlin Flow. Start with packages in the launcher build. Extract a module only when a dependency or independent build warrants it.

| Kotlin package | Owns | Public boundary |
|---|---|---|
| `home` | Host wiring, page selection, scroll and expansion state, app launch | `StateFlow<HomeState>`, user intents |
| `config` | Validation, migrations, drafts, atomic commits and recovery | `observeConfig()`, `commit(expectedRevision, candidate)` |
| `dashboard` | Presence resolution, stable layout identity, card registry and format defaults | `resolve(pageId, presence)`, `observeCard(instance)` |
| `data` | Weather, events, notes and notification repositories, connection discovery | `Flow<LoadState<T>>` per authorized query |
| `appearance` | Palette catalog, GitHub import, image cache, crops and fallback | `resolveAppearance(settings)` |
| `assistant` | Briefing, chat, voice input, local or cloud routing | `brief(context)`, `respond(request)` |
| `actions` | Permission checks, confirmations, execution and result reporting | `execute(request, origin)` |
| `platform` | Android callbacks, storage, network clients and background workers | Implements the interfaces above |

Only the host wires concrete implementations. Keep provider clients, credentials and model runtimes out of Composables. Use the same data repositories for the header, cards and assistant, with separate access checks for each consumer.

## Configuration and state

The [versioned example](../backend/launcher.example.yaml) specifies the proposed native format. The existing [prototype catalog](../dashboard/primary.yaml) supplies supported card formats. The HTML embeds its own copy. The example uses symbolic connection and shortcut IDs that require device-local binding.

- **Saved configuration** lives in app-private YAML snapshots. One snapshot contains all user-editable settings. List order determines page and card order. IDs survive renaming and reordering. Keep Primary's identity separate from the user's default page.
- **Device bindings** map opaque connection IDs to accounts and collections, and shortcut IDs to Android component and profile. Store small device preferences and manual presence in DataStore. Keep tokens in separate encrypted storage with keys protected by Android Keystore. Exclude secrets from exports.
- **Transient state** includes the selected page, per-layout scroll offset, card expansion, preview state and editor draft. Store only small restoration keys in saved state. Do not write scrolling or live events to YAML.
- **Caches** hold weather responses and decoded thumbnails with bounded lifetimes. Store images in private files referenced by theme and filename. Add Room when indexed history, offline notes or durable work requires it. Do not mirror private notifications by default.

### Startup and editing

1. Show cached Home and the app row without waiting for network, permissions or AI. Load and validate the latest committed snapshot off the main thread. If damaged, retain it for recovery and use the previous valid revision, then packaged defaults. Keep the drawer accessible even if all cards fail.
2. Resolve the visible page by ID. Manual presence selects Home or Away on Primary only. A later automatic provider may supply presence with explicit consent. Unknown presence uses the last valid choice, then Home. A transition must never navigate away from another selected dashboard.
3. Start an editor session against a fixed revision and layout ID. Freeze the edit target if presence changes. Back preserves the draft. The picker configures one temporary card at a time. Add card allocates a unique instance ID. Apply replaces one draft instance. Undo restores a removed instance and position. Popup Cancel discards that popup's changes. Settings Cancel discards the session.
4. Save validates the entire candidate and checks the base revision under a single writer lock. Report conflicts instead of overwriting concurrent edits. Stage referenced assets first, atomically replace the configuration using AtomicFile, then publish the new revision. Retain the previous snapshot and its assets. On write failure keep the draft open with Retry and leave the prior revision active.
5. The card settings shortcut uses the same commit path for a single change. Hiding shortcuts affects presentation only. Previews render draft values using cached data and never invoke actions, change provider data or trigger a paid request.

## Data and permissions

Use stable instance IDs for presentation and a separate query key for shared data. For example, two calendar cards can observe one query when profile, account, calendar IDs, range and time zone match. A format change alone requires no fetch. Cancel obsolete queries and ignore late responses after a source or account switch.

| Card | First implementation | Failure and privacy behavior |
|---|---|---|
| Weather | One repository supplies current conditions and forecast. Start with a chosen city. | Show cache age offline. Request location only for automatic positioning. |
| Calendar | Read CalendarContract.Instances for user-selected calendar IDs after READ_CALENDAR. Observe provider changes. | Only synced calendars are available through Android. Empty selection returns no events. |
| Notes | Start with local notes or a verified provider API. Filter by account, collection and pinned status. | Google Keep and Samsung Notes are samples. Verify supported access before offering either as a live source. |
| Notifications | User-enabled NotificationListenerService, active snapshot plus posted and removed events. | Respect profile boundaries and lock-screen redaction. Clear restricted data on revocation. |
| Briefing | Build a short factual summary from authorized cached inputs. Expand for details. | Fall back to deterministic text if models are unavailable. Omit inaccessible sources. |

Represent loading, ready, stale, empty, missing access and failure explicitly. Display last update and retry when useful. Use lifecycle-aware collection and supervised jobs so one failed source cannot cancel Home. Use WorkManager for deferrable refresh with network constraints and backoff. Stop subscriptions to hidden layouts unless another consumer needs them. Use system locale, time zone and 24-hour preference.

## Appearance

Default uses the saved accent. A selected theme overrides it while retaining the preference. Roundness is global. Keep wallpaper enablement, chosen filename and normalized crop per theme and image. X and Y range from 0 to 1 over the available pan distance. Zoom ranges from 1 to 3. Recalculate the visible rectangle for the current viewport. Decode thumbnails for the filmstrip and sample the selected wallpaper to screen size.

For GitHub import, validate public owner and repository names, resolve a revision and fetch colors.toml and supported backgrounds from that same revision. Validate hex colors, byte limits, image bounds and file types before activation. Never execute repository scripts. Cache assets locally, permit palette-only operation and fall back to the palette on image failure. Removing an active theme restores Default. Release unused files only after commit and rollback retention.

## Assistant and future automation

Route app launches and simple commands locally. Use Gemma 3 1B for optional local summarization after memory and latency tests on the S23. Offer Gemini for complex requests only when enabled and the user approves the outgoing context. Local-only mode must never fall back to cloud. Keep cloud credentials out of the APK. A developer-funded Gemini deployment may require a separate authenticated gateway. Voice starts on tap and requires microphone access.

Treat model output and notification text as untrusted. Resolve typed actions against an allowlist, recheck permissions and ask for confirmation before consequential changes. A future Home Assistant adapter, YAML workflows or predictions can reuse these boundaries. Defer a plugin SDK, prediction service and workflow engine until a specific use case needs them.

## Delivery and verification

1. Pin and build Lawnchair. Verify app launch, drawer access, system insets, default Home recovery and Samsung three-button navigation on the S23.
2. Implement the local configuration repository and dashboard resolver with fake data. Test process restart, damaged snapshots, conflicting saves, duplicate card types and switching presence during an edit.
3. Connect the app row and Compose editor. Match the prototype's Home and Away layouts, one-card picker, live previews and Cancel behavior. Test swipe versus vertical scrolling.
4. Add calendar and weather first, then notifications and verified note sources. Test airplane mode, revoked access, profile separation and overlapping refreshes. Add theme import and wallpaper caching with interrupted downloads and missing files.
5. Benchmark startup and scrolling before enabling optional inference. Test voice cancellation, low-memory recovery, local-only traffic and denied actions.

Run `python -m unittest discover -s backend` from the repository root with PyYAML installed. These checks cover configuration examples and prototype parity. Android integration and device behavior require separate tests.
