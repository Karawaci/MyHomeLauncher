# MyHomeLawnLauncher

**Product and engineering specification · Revision 3 · Personal Galaxy S23 edition**

Install one APK, choose it as Home, and use the launcher immediately. Keep frequently used apps in reach while a single scrolling workspace adapts to Home, Away and other user-defined contexts. Accounts, models and cloud services are optional. The target is Android 17 with One UI 9 and Samsung three-button navigation.

This specification supersedes the earlier architecture exploration and backend proposal. It describes the intended product. Section 9 distinguishes the browser demonstration, the standalone Android preview and the release requirements.

## 1. Everyday use

### The Home surface

| Region, top to bottom | Behavior |
|---|---|
| Android status bar | System insets, clock, connectivity and battery. Respect 24-hour time throughout. |
| Greeting | Fixed. Salutation and optional name on the left. Presence stays on the right. Line two shows the full weekday and date followed immediately by a 15 dp Settings gear with a 48 dp touch target in both greeting sizes. Condition and then temperature on line three. Compact mode reduces type and spacing. |
| Search or ask | Fixed input with voice shortcut. Local search remains useful with both models disabled. |
| Workspace | One vertically scrolling list per dashboard. Swipe horizontally between visible dashboards. |
| Dashboard buttons | Fixed directly above apps. Reclaim the whole strip when fewer than two dashboards are visible. |
| Applications | One fixed-height, horizontally scrolling row of manually selected apps, folders and shortcuts. Start with five visible positions. Preserve order across contexts. |
| Android navigation | Leave Recents, Home and Back to Android. Suppress the extra Lawnchair dock on this surface. |

Start with Primary only. A second dashboard is created by the user. Onboarding offers restoration, theme, name, cards and app selection. Each optional step can be skipped. Request access at first use.

### Gestures and return behavior

- Tap presence to select Automatic or a manual override with expiry. Tap weather for details. Swipe down on the greeting for notifications where supported.
- Lock direction after intentional movement. A horizontal gesture starting on a forecast, calendar strip or app row stays there through its boundary. Swipe up from the app row for the drawer. Provide a visible drawer affordance and an accessible alternative for each gesture.
- A dashboard button selects its page. Tap it again to scroll to the top. Long-press it or empty dashboard space to edit. Back dismisses the keyboard or top layer first. Preserve drafts on interruptions.
- Restore recent page and position on a short return. After 15 minutes by default, return to Primary. Home on a secondary page returns to Primary. Home there scrolls to the top. Keep Android system handling authoritative.
- Use approximately 48 dp touch targets, accessible labels, font scaling, high contrast and reduced motion. Provide alternatives to dragging. Test large text before reducing spacing further.

### Applications

Use Android and Lawnchair discovery within profile and visibility restrictions. Keep a searchable alphabetical grid as drawer default. Offer list, categories, tabs, hidden apps and optional suggestions. Let users drag or pick apps into the row, configure visible count separately from total, adjust height and icon size, and organize centered folder popups. Folders support renaming, sorting, multiple selection, scrolling and custom icons. Long-press menus prioritize native shortcuts, followed by placement, appearance and app management. Predictions never replace a manual selection.

## 2. Dashboards, context and editing

A dashboard describes what to view. Context describes circumstances. Work can be viewed while at Home. Primary remains available and serves as fallback. Additional dashboards start with a single Default layout and may opt into conditional visibility.

### Resolving a layout

1. Load the Default order and card instances by stable ID. A rename keeps all references intact.
2. Apply the active context's additions, hidden IDs, order and individual property overrides. Preserve inheritance for untouched properties. Removing an inherited card in a context hides it locally. Warn before deleting a Default card with dependent overrides.
3. Apply matching presentation rules by priority and configured order. For equal priority the first matching assignment to a property wins. User overrides take precedence. Show the winning source in the editor. Recompute from saved inputs when conditions expire.
4. Defer visual rearrangement during reading gestures, editing and conversations. Apply explicit manual changes immediately outside drafts. Keep the current dashboard if available. Otherwise return to Primary once idle. Avoid routine switch notifications.

Manual presence takes precedence over automated detection. Combine authorized Home Assistant entities, Wi-Fi, Bluetooth, geofences, calendar, schedule and activity where supported. Prefer low-power signals, configurable priority and a stabilization delay. On loss of signals use the last reliable state or Default. Predictions can suggest context. Presentation rules must never execute external device actions during rendering.

### One editor, two entry points

Settings → Dashboards manages names, draggable order, visibility, duplication and deletion. Opening a layout enters the same live editor as long-pressing Home content. Restore the entry point when the session ends.

- Replace the greeting with Cancel, layout selection and Save. Replace the app row with Undo, Redo and Preview. Keep dashboard switching available. Suspend real card actions, automatic rearrangement and external effects in preview.
- Show drag handles, gears and management menus on live previews. Identify customized, hidden and context-only cards. Allow simulated conditions without changing presence.
- **Add card** opens a searchable centered popup. Select one plus to expand its configuration and preview inside that popup. Back returns to the catalog. Cancel closes without insertion. Add card inserts a single draft instance, closes the popup and brings the card into view.
- Apply on an existing card updates the enclosing draft. Save validates and commits the complete session. Cancel discards it. Back asks only when changes would be lost. Reject conflicting revisions and offer reload. Preserve a recoverable draft through interruption.

## 3. Card library and dashboard placements

**Settings → Cards** opens the independent library. Create a card, name it, select a source and format, review its live preview and save. It can remain unassigned. Search by name and inspect the dashboards using each card. Its menu supports rename, duplicate, save as template, YAML export and deletion. Defaults apply to new definitions. Imported cards require validation and preview. Prevent deletion while linked and identify affected dashboards.

**Settings → Dashboards** controls placement. Add a saved card by reference and give each placement a stable ID. A local change stores just the overridden properties. Editing the library definition updates every inherited value. Reset a placement to restore shared values, or duplicate to get an independent definition. A template creates a separate copy. Removing a placement or dashboard preserves its library cards. Hiding an inherited placement affects only the selected context.

For example, save a Celsius weather card in the library. Place it on two dashboards and change one placement to Fahrenheit. Changing the shared forecast format updates both dashboards and preserves the local unit. Removing both placements leaves one unassigned card.

### Presentation and behavior

A format determines presentation. Collapsed, standard and expanded states determine detail. Adaptive interaction uses inline controls, centered detail popups and external apps. Users can choose inline or popup behavior globally and per card. Unsupported inline operations use the next available surface.

Show an optional icon and title, one primary action and a useful expansion control. Hide gears during normal use by default. Long-press a header for management and an item for its actions. Keep format controls inside settings. Show a live preview, format, default state, content, source and appearance first. Group visibility, behavior, cache, reset and YAML under Advanced.

| Primary order | Standard | Expanded and source behavior |
|---|---|---|
| 1 · Daily brief | Two or three conversational sentences interpreting the day. One sentence when collapsed. | Add useful context and actions. Offer tone, length, sources, custom instructions, bullets and highlights. Omit unauthorized facts and use deterministic text offline. |
| 2 · Weather | Combined forecast with horizontal hours. Keep current conditions in greeting. | Daily outlook, warnings, humidity, wind and UV. Offer compact, hourly, daily and detailed views. Start with Open-Meteo, selectable units, saved locations and a 30-minute freshness target. |
| 3 · Calendar | Agenda grouped by date. Collapsed shows the next event. | Month with selected-day agenda. Also offer upcoming, week and month views. Select service, account and calendars per card. Prefer Android Calendar Provider, respect read-only sources and deduplicate. |
| 4 · Notes | Pinned and recent previews. | Grouped lists, grid, single note and checklists. Select service, notebook, folders, labels and filters. Local notes, Markdown and supported providers. Third-party apps may offer only launch or sharing. |
| 5 · Notifications | Grouped inbox, hidden when empty. | Summary first, then important and grouped items. Search discoverable apps with individual toggles per card. Exclusions also filter summaries. Leave Android notification delivery unchanged. No history by default. |

| Optional card | Behavior |
|---|---|
| Tasks and reminders | Group overdue, today and upcoming tasks. Support completion with undo, subtasks, recurring items, lists and authorized reminders. Avoid duplicate provider alerts. |
| Home Assistant | Native tiles, rooms, sensors, history, scenes, media and controls. Discover entities over authenticated APIs. Use live updates where needed. Embedded views depend on support. Only mapped Lovelace types can be translated. |
| Media | Primary player plus independently controlled secondary sessions. Pin a player, filter sources, distinguish outputs and hide unsupported commands. |
| Travel | Journey, departure margin, traffic, saved places and transport choices. Use selected providers and navigation apps. Require authorization for location sharing. |
| Custom and external | Visual, YAML and AI-assisted builder with preview. Register templates, Android widgets and optional plugin cards. Respect external widget styling and interaction limits. |

Use shared authorized queries. Preserve cached content during refresh, flag staleness and give retry or reconnect where useful. Empty cards may hide, collapse or display an empty state. A duplicate receives a new identity. A linked instance references shared configuration with local overrides. Unlinking copies the resolved configuration. Templates omit secrets.

## 4. Settings and appearance

Use one searchable settings tree. Other screens link to each preference's owner. Simple changes apply immediately outside transactional editors. Visual drafts use Apply and Cancel. Avoid stacked dialogs.

| Group | Owners |
|---|---|
| Personalization | Appearance owns themes, wallpaper and visual styling. General owns greeting preferences, compact mode, card gear visibility, accessibility and gestures. |
| Workspace | Dashboards owns composition, visibility and order. Cards owns the independent library, new card defaults, templates and YAML. Applications owns shortcuts, folders and the drawer. |
| Intelligence | Assistant owns search and model preferences. Adaptive learning owns local suggestions and exclusions. Context owns detection. Automations owns rules and actions. |
| Integrations | Connections owns accounts and source discovery. Modules manages availability and dependencies. Plugins owns external extensions. |
| System | Privacy and permissions owns data access, exclusions and retention. Backup and restore owns portability. Advanced owns performance and diagnostics. About owns versions, updates and licenses. |

Keep category order stable and place frequently used controls first. Provide a preview where useful, then content, appearance and behavior, followed by advanced settings and portability. Put destructive actions last. Every Launcher settings page, including nested editors, fills the phone screen. Use a consistent Back arrow, title, Close button, scrolling content and fixed actions. Direct Home interactions retain centered popups. Cancel closes without saving.

**Appearance** opens with Themes, including import and removal. Background follows for themes with wallpapers. Group the enable switch, interactive crop frame, reset, filmstrip, position and zoom sliders together. Keep the crop tool visible while wallpaper is enabled. Omit the standalone appearance preview. Style controls come last. Card previews remain available.

Resolve each visual property through theme, global appearance, component, dashboard, individual item and context. Expose the inherited source and Reset. Keep explicit overrides on theme change. The theme supplies the effective accent while selected. Retain the user's previous accent for Default. Personal presets can include type, spacing, radius, opacity, borders, shadows, animation, icon and label preferences.

For GitHub import resolve one revision. Inspect palette, backgrounds, supported metadata and icon templates. Validate paths, bytes, decoded dimensions and formats. Run no repository scripts. Offer compatible properties selectively. Enable wallpaper only when available. Show a filmstrip for multiple images, pan and zoom over a live crop and remember each crop separately. Fall back to the palette on image failure.

Prefer individual icons, selected Android pack, mapped bundled assets, compatible references, optional themed monochrome and finally the original icon. Ouranios Pharos provides a palette, Cloud Atelier references Adwaita, and the Anime theme contains desktop SVG templates requiring Android mappings. A desktop theme name alone supplies no Android assets.

## 5. Search, intelligence and actions

Open a fresh overlay with local search and recent or suggested apps. Rank matching categories only. Offer Show more, web search and an explicit assistant action. Conversations expand in place. Preserve dashboard position on dismissal. Separate ordinary searches from local conversation history. Offer resume, new, delete, retention and private sessions. Tap the microphone for speech, hold for push-to-talk, show transcription, allow editing and cancellation, and make spoken responses optional. No continuous listening.

| Request | Processing |
|---|---|
| Open an app, query an agenda, toggle an authorized entity | Native search, provider or registered action |
| Rank results or recognize a routine | Lightweight local statistics with opt-in learning, exclusions, decay and reset |
| Summarize allowed information | Deterministic fallback or optional Gemma 3 1B after device benchmarks |
| Complex writing or reasoning | Optional Gemini with permission for the specific outgoing data. Web research requires a configured tool. |

Automatic, local-only, prefer-local, prefer-cloud and ask-before-cloud routing must respect privacy policy. Show the execution source. Local-only never escalates. Learning is independent of model inference. Keep suggestions inside existing surfaces, allow dismissal and explain recommendations. A learned pattern can propose an automation. Only approved rules can execute it.

### Unified declarative framework

Visual editing, YAML and AI proposals produce the same versioned typed model. Validate syntax, stable references, capabilities, schema and permissions before preview and commit. Preserve unsupported definitions for recovery. No arbitrary scripts, shell execution, raw credentials or unrestricted paths. Restrict resource sizes, nesting and expression complexity. Imported workflows start disabled. Reapprove expanded permissions after updates.

A card binds native elements to authorized data. A skill names a reusable sequence invoked by voice, chat, gesture or button. An automation runs actions after a trigger and condition checks. A presentation rule computes a temporary visual override. One dispatcher validates the request, checks origin and permissions, requests confirmation if necessary, executes and records a redacted result. Apply cancellation, timeout, duplicate protection, recursion limits and cooldowns. Simulations return previews without external effects.

Illustrative portable definition for the future schema

```yaml
schema: 1
kind: skill
id: evening
name: Evening mode
actions:
  - type: home_assistant.activate_scene
    connection: home
    entity: scene.evening
  - type: dashboard.open
    dashboard: entertainment
```

A missing connection or dashboard blocks activation with an actionable diagnostic. Packages may group dashboards, cards, themes, sources, templates, skills and automations. Validate and display the requested capabilities before import.

## 6. Independent projects, single installation

**One signed, directly installable APK per release.** The user installs MyHomeLawnLauncher once and selects it as Home. The build includes the launcher host, bridge, native feature code, default assets, configuration, migration and recovery support. Core operation requires no companion installation, root, account or model download. Optional models, assets and YAML packages can update separately. Third-party widgets and external plugins depend on separately installed apps only when explicitly selected.

| Project | Owns | Independent verification |
|---|---|---|
| Lawnchair upstream | HOME activity, lifecycle, app discovery, launch, profiles, drawer infrastructure, shortcuts and widget hosting | Build the untouched pinned commit and its pinned SystemUI revision. |
| MyHome | Kotlin host contracts, standalone development host, design system, workspace, cards, settings, features, intelligence and services | Compile without Lawnchair classes and test contracts against fake capabilities. |
| MyHomeLawnLauncher | Compatibility manifest, Lawnchair adapter, optional source patches, assembly, signing and release tests | Resolve pinned inputs, check required capabilities, apply only needed patches and build the integrated APK. |

Dependencies point toward the MyHome Host API. Required capabilities include lifecycle, workspace and application access. Optional capabilities cover drawer, shortcuts, widgets, wallpaper, icons, gestures, navigation and system UI. Expose read-only observable state and typed operations. Keep platform-specific classes in adapters. If a capability is missing, disable its dependent controls with a reason. Keep the system-owned navigation bar outside launcher rendering.

**Upgrade path.** Pin the upstream and framework revisions, bridge version, host capabilities, ordered patch hashes, toolchain, schemas and release code. Start with the unmodified host. Update adapters first. Add a minimal version-specific patch only for missing hooks. Check application against a clean tree and fail on conflicts. Retire obsolete patches. Keep the previous working manifest. End users receive a complete signed APK for each native update.

## 7. Runtime and data boundaries

| Area | Decision |
|---|---|
| UI | Compose with AndroidView interoperability. HorizontalPager, one LazyColumn per dashboard and a LazyRow for shortcuts. Use shared components for production, development, preview and simulation. |
| Modules | Lightweight registry and explicit Kotlin constructor injection. Assemble dependencies in each host. Start with feature packages. Split Gradle modules where tests, builds or dependencies justify it. |
| Lifecycle | Validate required and optional dependencies, reject cycles, initialize on demand, suspend idle work and release disabled resources. Preserve configuration. Report affected features before disabling. |
| State | Feature repositories publish immutable Flow or StateFlow values. ViewModels translate UI requests to typed commands. SharedFlow carries disposable events. Record durable operations before scheduling. |
| Persistence | Room owns structured layouts, overrides, rules, local content and opted-in learning. Proto DataStore owns small preferences. Each field has one owner. YAML is an editing and exchange format. |
| Assets | Private storage for models, images and attachments. Separate bounded caches. Keep device bindings apart from portable IDs and MyHome storage apart from Lawnchair schemas. |
| Resource policy | Balanced by default. Also offer Battery saver, Performance and Custom. Use callbacks for sessions, packages, calendar and notification changes. Share provider requests and suspend invisible work unless another authorized consumer needs it. |

WorkManager handles deferred work with constraints and backoff. Periodic work has a 15-minute minimum and no precise delivery guarantee. Use supported reminder scheduling when eligible. Load Gemma only on demand, release under pressure and respect heat, battery and data saver. Default background inference off. Generate scheduled briefs deterministically or wait for visibility. Verify One UI sleeping behavior and process restoration on hardware.

### Privacy and recovery

Request Android access, then check feature capability, source, destination and action authorization. Same-process modules share a sandbox. Internal policies rely on repository and dispatcher enforcement. External plugins require isolated processes under separate app identities, verified callers and revocable interfaces. Never pass connection secrets to plugins or models.

Start with cloud processing, learning, notification history and sensitive source sharing off. Store credentials encrypted with Android Keystore-protected keys. Exclude credentials and model files from portable backups. Reauthorize accounts on restore. Use undo for reversible changes, confirmation for consequential actions and device authentication for sensitive controls such as locks. Treat messages, model output and imports as untrusted.

Version database, dashboard, card, automation, theme and configuration schemas separately. Snapshot before significant migrations. Validate references and migrate transactionally. Preserve unknown data. On repeated startup failure offer minimal Home, extension and automation suspension, snapshot recovery and Android Home settings. Preserve One UI Home as fallback.

## 8. Delivery and verification

1. **Foundation.** Build an untouched Lawnchair baseline, a standalone MyHome host and a minimal combined debug APK. Verify launcher selection, app launching, drawer, three-button insets, recovery and return to One UI Home.
2. **Everyday launcher.** Implement the fixed shell, dashboard resolver, manual application row, folders, editing, search, settings and theme handling. Test single and multiple dashboards, gesture conflicts, large text and process interruption.
3. **Information.** Add weather and calendar first. Follow with notes, notifications, tasks, media, travel and Home Assistant. Test provider loss, permission revocation, offline behavior and profile boundaries.
4. **Intelligence and extensions.** Add approved rules, local predictions, optional models, YAML packages and external plugins incrementally. Verify local-only traffic, confirmation boundaries, loop prevention and cold-start performance.
5. **Release.** Keep separate development, beta and stable identities as appropriate. Maintain one permanent production application ID and protected signing identity, increase version codes and verify APK signatures. Install a signed update over an earlier build and check layouts, crops, folders and permissions survive. Use corrective higher-version builds for recovery where Android blocks downgrades.

Run unit, contract, schema, migration, UI, screenshot, integration and recovery checks. Measure startup, scrolling, memory, heat and battery on the S23. Test locked, offline, low-memory and interrupted states. No performance target counts as measured until hardware results exist.

## 9. Review record and prototype acceptance

The existing standalone preview proves a narrow Kotlin dashboard and sample weather path. The earlier integrated build stopped at SDK 37.2 licensing. Full host compatibility, stable signing and physical-device behavior remain unverified. The browser build uses local sample data. Its simulated system controls cannot demonstrate native permissions, app discovery or inference.

| Earlier ambiguity | Consolidated decision and acceptance check |
|---|---|
| Library vs dashboard | Create a card without assigning it. Link it, change a shared property, remove the placement, reload and verify that the card still exists. |
| One vs two starter pages | Start with Primary. Create a second, reorder it and hide or remove it. Verify all button space returns. Preserve existing saved layouts where compatible. |
| Default vs Home | Default is inherited configuration. Home and Away are contexts. Edit a Home-only property, change Default, then reset the override and check inheritance. |
| Immediate vs saved changes | Toggle a simple preference. Cancel a separate dashboard draft after adding and reordering cards. Only the preference persists. |
| Predictive vs fixed row | Scroll six user-selected apps across five visible slots. Switching context keeps their identities and order. |
| YAML vs database | Round-trip a supported card through visual and YAML editors. Reject invalid content without changing the saved card. |
| Intelligence vs permission | Disable cloud and models. Verify local app search and deterministic summaries still work. An excluded notification contributes no summary text. |
| Independent releases vs one APK | Change only the host revision, rerun compatibility and installation checks, and retain MyHome settings. No additional launcher package is required. |

**Review assumptions.** The first release uses Primary as the return destination and allows configurable inactivity duration. Rule ties use the first matching assignment per property. Unknown or absent data is shown as unavailable. Existing example YAML and standalone Kotlin checks use an older Home/Away fixture and require explicit migration before use as a production schema.
