# MyHomeLawnLauncher architecture

> Historical design exploration. Follow the [consolidated specification](specification.md) for current decisions.

MyHomeLawnLauncher gives one person a consistent Home screen on a Samsung Galaxy S23 running Android 17 and One UI 9. The middle of the screen adapts to the current task. The apps at the bottom stay where the user put them.

The first prototype must prove that Home stays usable when a configuration fails, a service disconnects or an AI model is loading. The [delivery plan](#delivery-plan) separates that milestone from the full design.

## 1 · Lawnchair foundation

Start from a pinned revision of [Lawnchair 16-dev](https://github.com/LawnchairLauncher/lawnchair/tree/16-dev). Keep its Home activity, app discovery, drawer, search, folders, icon cache, widget hosting and dock. Android and One UI retain the lock screen, system gestures and Recents. The design assumes an ordinary installation without root. Check that the user can preview the launcher, select it as Home and return to One UI Home.

## 2 · Workspace navigation

A **workspace** is the content shown in the center of Home. Swipe horizontally there to change workspaces, or use the workspace selector. Swipe vertically to read more. Keep Android’s Back edges available and give a carousel first use of gestures that start inside it. The selector provides an alternative to swiping.

For example, arriving at the office can bring up Work. A swipe to Personal pauses automatic switching. Locking Personal keeps it active until the user unlocks it. Neither operation moves the fixed apps.

## 3 · Screen composition

| Top to bottom | Behavior |
|---|---|
| Android status bar | Honor system insets and visibility settings. |
| Greeting | Keep its position fixed. Text, date and optional assistant controls can change. |
| Contextual workspace | Fill the remaining height. Only this region scrolls and switches. |
| Personal applications | Keep one fixed row. Adjust row height to icon size and optional labels. Predictions never displace these apps. |
| Lawnchair dock | Preserve native settings, layout and behavior. |

## 4 · Layout and context switching

Each workspace has a vertically scrolling root. Nest sections, grids, stacks, tabs and conditional content inside it. Use content height by default, grid spans for alignment and proportional widths for horizontal stacks. Respect explicit size limits and native widget constraints.

Resolve competing selections in descending order of priority.

1. User lock
2. Temporary manual selection, including a swipe
3. Explicit context rules in priority order
4. Learned prediction above the configured confidence threshold
5. Default workspace

Configure activation timing, cooldown, transition and state expiry per workspace. Default to a slide on swipe and a crossfade for automatic changes. Defer automatic changes during scrolling, editing or an active control gesture. Restore scroll position, tabs and expanded cards independently of data freshness.

## 5 · Cards and widgets

A card registry pairs each supported type with a renderer and a configuration schema. Render native Compose cards, nested YAML layouts, Android widgets, Home Assistant controls, web dashboards and supported plugin content. AI-generated cards go through the same validation as hand-written YAML.

The card manager supports visual editing, YAML, templates, AI drafts, import, export, drag and resize, preview, undo and version restoration. Editing a shared card offers three choices. Update all linked instances, override this instance or detach a copy. Keep dismissals and expansion state per instance.

Cards subscribe to shared data. Refresh on relevant events, a schedule, visibility or explicit request. Show cached values with their age. A provider failure affects only dependent cards. Preserve a clear distinction between an unavailable switch and a switch that is off.

## 6 · Entities and providers

An **entity** is a named value with a type, source, timestamp, availability and optional attributes. Providers publish changes through a shared registry. For example, a battery card and a charging reminder can both observe `device.battery`. A Home Assistant provider can publish `ha.sensor.solar_power` under a server-specific namespace.

Expose discovery, history, permissions and dependent cards or workflows in the entity browser. Recalculate template entities only when inputs change. Reject dependency cycles. Keep individual occurrences such as doorbell presses separate from current state so two presses remain distinguishable.

## 7 · Actions and automation

An **action** is a typed operation. A **script** sequences actions. A **skill** is a script with discoverable inputs, outputs and a description. An **automation** adds triggers and conditions. All use one executor, whether invoked by a tap, voice command, template or scheduled event.

Support branching, bounded loops, timeouts, cancellation and single, restart, queued or bounded parallel runs. Offer visual and YAML editors, reusable blueprints and dry runs. Show proposed changes before enabling generated routines. Deduplicate repeated triggers for the same event. A calendar refresh must not create a second reminder for the same meeting.

## 8 · Integrations and plugins

Each integration declares which entities, actions, events, cards and settings it provides. Native extensions use versioned Android interfaces in separately installed apps. Remote services use authenticated connections. Declarative packages compose capabilities that the host already supports.

Home Assistant (HA) is optional. Support multiple servers, WebSocket state updates, REST queries, service calls and opt-in event publishing. Native cards can display supported Lovelace configurations. Existing Companion App widgets and embedded dashboards cover other cases. Keep time-critical home routines on the server. On disconnect, mark cached values stale and disable operations that require live confirmation.

## 9 · YAML configuration

YAML is the editable source for layouts, themes, entities and workflows. A root file can include category directories and self-contained packages. Resolve references within the package, apply inheritance, validate typed parameters and permissions, then publish an immutable configuration snapshot. Preserve source comments and unsupported editor fields when switching editing modes.

Use restricted expressions with explicit functions and bounded evaluation. Support a documented subset of Home Assistant syntax. Report errors with the file, line and affected component. Reload changed dependencies only. Keep the last working snapshot available throughout. The parser library and exact schema still need prototype validation.

## 10 · Themes and appearance

Mix semantic colors, wallpaper, typography, icons and card styles independently. Apply system and Lawnchair defaults first, then the global theme, active variant, workspace, section and card overrides. Preserve accessibility constraints, system font scaling and native dock behavior.

Support manual, scheduled and contextual switching with a temporary lock. Preview imported components before applying them. An Omarchy importer may extract compatible colors and assets. It must ignore desktop scripts. Reverting a theme preserves app placement, workflows and learned preferences.

## 11 · Personalization and prediction

Use opt-in signals such as usage, time, app sequences and familiar networks to score suggestions locally. Blend initial defaults with observations as history grows. Rank only within designated adaptive areas. A frequent Camera → Photos sequence can raise Photos in the suggestions card without changing the app row.

Show why an item was suggested, honor exclusions and support private sessions, corrections and selective reset. Record the source and sensitivity of remembered preferences. A detected routine becomes a proposal the user can review. Learning works with AI disabled.

## 12 · Chat, voice and hybrid AI

Offer quick chat in a bottom sheet, full conversations, a workspace card, an in-launcher floating view, voice-only interaction and simplified driving controls. Support streaming, temporary chats, searchable saved conversations and attachments where the provider allows them.

| Request | Handling |
|---|---|
| Open an installed app | Resolve the exact command locally. |
| Summarize private notifications | Use Gemma 3 1B via LiteRT-LM with permission. Keep the source text local. |
| Generate a complex dashboard | Offer Gemini in Hybrid mode. Preview exactly what will leave the device and request approval. Validate and preview the result before saving. |
| Change a connected device | Resolve the target and submit a typed request to the shared action executor. |

Start voice input with push-to-talk. Prefer local recognition and discard raw audio by default. Remote speech processing requires its own disclosure and approval. Wake words and Android assistant-role support require S23 testing. An ambiguous command cannot authorize a sensitive action.

Support disabled, local-only and hybrid operation, with cloud preference, cost limits and battery controls within policy. Missing local models never trigger a silent upload. Show the provider used and support cancellation. See the [routing rules and tests](aria-architecture.md#myhomelauncher-model-routing).

## 13 · Extension management

| Decision | Recommended behavior |
|---|---|
| 13A Sources | One manager for installed items, catalog discovery, local archives, GitHub URLs and updates. Show source owner, version, license and requested access. |
| 13B Formats | Declarative YAML bundles for workspaces, cards, themes, blueprints and scripts. Android installs native plugin APKs separately. Register remote providers through explicit connection settings. |
| 13C Compatibility | Validate schema and host API versions. Namespace IDs by source and package. Resolve required and optional dependencies, reject cycles and conflicting requirements. Pin exact revisions and digests in a local lockfile. |
| 13D Installation | Stage in private storage, limit downloads and expanded sizes, reject path escapes, scripts and unsupported tags. Verify publisher signatures when available. A checksum alone cannot establish publisher identity. Preview with sample data, no live actions. |
| 13E Updates | Check on demand or periodically on unmetered connections. Default to reviewed installs. Allow opt-in automatic compatible updates from trusted publishers within approved access. Pause on new permissions, changed signer or incompatible schema. |
| 13F Recovery | Validate the entire candidate configuration, checkpoint it and switch atomically. Retain the last working package set. Disable dependents with an explanation if a provider disappears. Stop subscriptions and jobs on disable. Show affected workspaces before removal. |

Example package manifest, subject to schema design

```yaml
id: home.energy
version: "1.0.0"
schema: 1
requires:
  launcher_api: ">=1.0.0 <2.0.0"
  integrations: [home_assistant]
contributes:
  cards: [cards/solar.yaml]
requests:
  read: [ha.sensor.solar_power]
  actions: []
```

A solar display can read one sensor after approval. An update that adds a switch requires fresh approval. Declining keeps the previous display. Rollback restores package files and settings only. It cannot reverse actions already performed or downgrade Android APKs.

## 14 · Storage, permissions and performance

| Decision | Recommended behavior |
|---|---|
| 14A Ownership | Keep native desktop and widget bindings in Lawnchair. Store private versioned YAML and assets as configuration authority. Cache compiled models by digest. Use DataStore for small local preferences and Room for indexed memories, history, installation records and durable workflow state. |
| 14B Secrets | Store encrypted tokens separately with Android Keystore-protected keys. Exclude credentials, permission grants, private chat, raw sensor data and model binaries from configuration export. Keep shared Gemini service secrets outside the APK. |
| 14C Permissions | Check OS access, package grants, entity and action scope, destination and confirmation on every invocation, including nested workflows. Never allow a called script to expand its caller’s authority. Revoke active subscriptions and clear restricted caches on permission loss. |
| 14D Privacy | Request usage access, notification access, calendar, location and microphone separately when needed. Allow source exclusions, expiry and per-category deletion. Reset learned scores when history is cleared. Temporary chats stay out of durable memory. Log action outcomes without prompt or notification bodies. |
| 14E Power | Share subscriptions, bound caches and suspend hidden cameras and WebViews. Use WorkManager for deferrable work, refresh stale state on resume and leave time-critical home routines on the HA server. Load Gemma off the UI thread, serialize inference and unload under pressure. |
| 14F Recovery | Export selected configuration and assets with a version manifest. Preview restore, migrate a copy and retain the prior version. Reauthorize integrations and rebind widgets where needed. Repeated startup failures open a minimal local Home with app drawer, diagnostics and restore controls. |

### Acceptance tests on the Galaxy S23

- Measure warm Home return from navigation to tappable fixed apps. Target 500 ms or less in 19 of 20 trials. Compare against unmodified Lawnchair with AI off, Gemma loading and Home Assistant disconnected.
- Check gesture and button navigation, Samsung Back edges, workspace swipes, nested carousels, widget scrolling, font scaling and TalkBack. Confirm the fixed row never moves during automatic changes.
- Measure peak memory, frame delays, first token time, thermal status and overnight battery drain against baseline. Set additional budgets after measurements.
- Simulate revoked notification access, interrupted updates, offline startup, missing plugins, low storage and process death during a workflow. Never replay an uncertain consequential action automatically.

## 15 · Software architecture

Start with one Android launcher APK. Keep the following boundaries as Kotlin packages where feasible, extracting Gradle modules only when independent tests, build isolation or platform dependencies justify it.

| Responsibility | Owns | Boundary |
|---|---|---|
| Lawnchair host | Lifecycle, native dock, fixed row, drawer, Android widget binding and recovery | Mount a Compose workspace inside a reserved region. Verify sizing, touch handling and persistence against the pinned upstream revision. |
| Workspace UI | Greeting, scrolling, swipe switching, cards, editors and assistant surfaces | Observe state and emit user intents. Keep a single owner of vertical scrolling. |
| Configuration and extensions | YAML parsing, package resolution, themes, schema migrations and snapshots | Publish immutable validated versions. Never invoke actions during parsing or preview. |
| Entity runtime | Typed states, availability, subscriptions, calculated values and discrete events | Publish source and freshness. Coalesce state updates without dropping distinct events. |
| Actions and workflows | Triggers, script runs, execution limits, conflict resolution and consent | One authorization path for taps, speech, AI, rules and plugins. |
| Personalization | Context, scores, routines, memory and explanations | Publish recommendations. Workspace policy decides whether to apply them. |
| Assistant | Chat, speech, context filtering, Gemma and Gemini | Return text, configuration drafts or typed action requests. No direct device control. |
| Adapters | Android services, HA, remote services, IPC, persistence and workers | Implement small provider interfaces. A failed adapter degrades only its dependent features. |

Keep entity, card, action and workflow contracts independent of Android views. Wire implementations in the host. Feature packages depend on contracts and never import the host. Treat chat and cards as separate consumers of the same tools.

### How a voice command changes a light

“Turn off the living room lights” becomes a typed request through local speech and intent handling. Resolve the specific HA server and light. Show a choice if ambiguous. Check access and confirmation policy, submit once, and wait for the HA state event. Both chat and the card observe the result. If confirmation times out, show unknown status and refresh before offering another attempt.

## Delivery plan

Build in small increments. Keep a working Home screen at each milestone.

| Phase | Deliverable | Evidence to collect |
|---|---|---|
| 0–1 | Build a pinned, unmodified Lawnchair revision. | Record the S23 baseline for launch, gestures, widgets and default Home recovery. |
| 2–5 | Build the five areas, YAML rendering, two swipeable workspaces, manual lock and live battery entity. | Switch workspaces offline, resize the app row and recover from invalid YAML without losing access to apps. |
| 6–8 | Connect an HA sensor and light, then add editors and workflows. | Confirm a light change from server state. Test denied access, reconnect and duplicate reminders. |
| 9–10 | Add GitHub packages, theme rollback, local predictions and memory controls. | Recover from an interrupted update and verify that a learning reset removes the learned ranking. |
| 11–13 | Add Gemma, Gemini, chat and push-to-talk. | Benchmark local inference and verify zero cloud calls in local-only mode. Test cancellation before a device action. |
| 14–15 | Stabilize the plugin SDK, catalog, updates and release build. | Remove an external provider, restore a backup and run the S23 acceptance tests. |

## Source and licensing notes

The [ARIA inventory](aria-components.md) identifies 110 Kotlin reference files across eight selected groups, plus two bundled skills. This includes chat and briefing components. Retain the Gemma and Gemini provider scope. Review ARIA’s [dual license](https://github.com/trek-boldly-go/aria-launcher/blob/f259baa/LICENSE-ARIA.md) and file-level attribution before copying source. See [launcher research](launcher-research.md) for other implementation references.
