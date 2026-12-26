# ARIA architecture in isolation

Static review of [ARIA f259baa](https://github.com/trek-boldly-go/aria-launcher/tree/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria). The diagram groups responsibilities. Arrows show information flow, not Gradle modules.

## What runs inside the launcher

```mermaid
flowchart TD
    Android[Android usage events] --> Collection[UsageCollectionWorker]
    Collection --> Store[UsageDataRepository / Room]
    Store --> Rank[NightlyPredictionWorker and PredictionEngine]
    Rank --> Store
    Store --> Home[AriaHomeState]
    Context[Current context] --> Home
    Home --> Panel[Suggested apps]
    Context --> Brief[BriefAggregator]
    Brief --> Editorial[BriefEditorialEngine]
    Editorial --> Provider[LlmProviderManager]
    Provider --> Local[LiteRT]
    Provider --> Remote[Configured endpoint]
    Brief -->|No usable editorial result| Rules[Heuristic sources and ranking]
    Rules --> Cards[Brief cards]
    Editorial --> Cards
    Cards --> Home
    Chat[AriaChatHandler] --> Provider
    Chat --> Tools[ToolExecutor]
```

**App prediction** uses historical foreground events grouped by context. It can run without a language model. Keep the current context separate from training history so a context change can refresh suggestions without retraining.

**Brief generation** tries editorial generation first. [BriefAggregator](https://github.com/trek-boldly-go/aria-launcher/blob/f259baa/lawnchair/src/com/aria/launcher/aria/ui/brief/BriefAggregator.kt) can rank available sources when that yields no cards. This fallback is distinct from [provider selection](https://github.com/trek-boldly-go/aria-launcher/blob/f259baa/lawnchair/src/com/aria/launcher/aria/llm/LlmProviderManager.kt#L386-L403), which can reuse a previous remote provider if the local model is missing.

**Chat and actions** have a separate tool executor. The editorial engine also handles tool calls. A replacement should apply the same permission checks to both paths.

## Source boundaries

Direct Kotlin imports under the ARIA package, excluding self-imports. Counts omit XML, generated bindings and dependencies outside this tree.

| Package | Kotlin files | Imports other ARIA packages | Files referencing Lawnchair or Launcher3 |
|---|---:|---|---:|
| chat | 6 | data, engine, llm | 0 |
| data | 30 | engine, llm | 0 |
| engine | 36 | chat, data, llm, ui | 0 |
| llm | 14 | data, engine, scheduler | 0 |
| scheduler | 3 | data, engine, llm | 0 |
| ui | 43 | chat, data, engine, llm | 6 |

The packages depend on each other in both directions. Moving the engine folder alone would leave unresolved types. Android services, Room, dependency injection and workers also need host wiring.

| Existing integration | Responsibility to move behind an interface |
|---|---|
| LawnchairApp | Register background work and initialize services |
| LawnchairLauncher | Refresh context on lifecycle events |
| AriaSmartspaceContainer, AriaPredictedPanel, CardFeed | Render results and forward user actions |
| RulesScreen, MemoryManagerScreen, AriaOnboardingActivity | Supply theme, permissions and preference controls |
| Lawnchair preference navigation and ARIA settings | Configure providers, consent and diagnostics |

## Proposed boundary for MyHomeLauncher

1. **Start with a pure Kotlin ranker.** Accept timestamped launches, a context bucket and eligible app IDs. Return ordered IDs and scores. The host resolves icons and labels, filters pinned apps and leaves manual layouts untouched.
2. **Add Android adapters.** Isolate usage access, lifecycle, local storage and scheduling. With access denied or no history, return an empty suggestion list. Clear learned data on reset.
3. **Add cards independently.** Define card and action types outside the UI. Start with local rules. Resolve actions through the host and require confirmation for consequential actions.
4. **Keep model access optional.** Provide off, local-only and explicitly authorized remote modes. A missing model in local-only mode must produce a local fallback with zero network requests.

Verify with a fake clock and synthetic events. Check stable tie ordering, separate work and home rankings, removed apps, denied permissions and unchanged favorites. Run the ranker tests without Android or Lawnchair on the classpath.

This is a design reference. No upstream implementation was copied or compiled. Review [ARIA licensing](https://github.com/trek-boldly-go/aria-launcher/blob/f259baa/LICENSE-ARIA.md) before reusing original source.

## MyHomeLauncher model routing

Proposed design for the optional assistant. AI starts off. Local mode enables Gemma 3 1B IT via LiteRT-LM. Hybrid mode also allows Gemini cloud requests. Show the selected provider and reason before sending, and label the result with the provider that answered.

| Request | Route | Reason |
|---|---|---|
| “Open Maps” or tap a profile | Launcher code | An exact match needs no inference |
| “Show the apps I use after dinner” | Gemma extracts the time range, local ranker selects apps | Usage history stays on the phone |
| “Summarize these notifications” | Gemma | Private device content stays local |
| “Compare three options and draft a weekly plan” | Gemini in Hybrid mode after approval | Multiple constraints and a longer response |
| “Plan my day around meetings” | Local code extracts free intervals, Gemini can plan from approved intervals, local code restores event labels | Meeting titles and attendees stay local |

### Routing order

1. Resolve exact launcher commands locally. If AI is off, offer search or manual controls for everything else.
2. Keep background tasks and raw device records local. Never attach notification text, contact lists, location history, previous chats or tool results automatically. Treat summaries as private too.
3. Default to Gemma for short requests. Consider Gemini for multi-step planning, comparisons, inputs exceeding the tested local context budget or an explicit request for Gemini. If uncertain, start locally.
4. Require Hybrid mode, connectivity, configured service access and a foreground preview of the exact outgoing payload. Approval applies only to that payload. Recheck mode before sending. Keep Gemini credentials out of the APK.
5. If approval is declined, Gemini is unavailable or quota is exhausted, offer a smaller local task. If Gemma is missing or fails, offer a download or manual controls. Never upload on failure or queue a delayed cloud retry.
6. Validate proposed actions against supported operations and Android permissions. Require confirmation before applying a generated routine or sending a message. Neither model executes actions directly.

### Acceptance checks

Use fake providers and record call counts. Verify zero remote calls in Off and Local modes, for background requests, after cancellation and when the local model is missing. In Hybrid mode verify a short private task calls only Gemma. For an approved planning request verify one Gemini call with exactly the reviewed payload. Simulate a timeout and verify no duplicate actions.
