# MyHomeLauncher · Initial architecture
**Version 0.1 · Design proposal for the ecosystem · Android first**

MyHomeLauncher brings the user's applications, information and services into one workspace. People can start with an ordinary launcher, ask a question, and keep developing the answer for as long as it remains useful. Familiar tasks should require progressively less guidance.

This proposal guides the next build. The earlier prototype and its specification document a previous design.

## 1. Three concepts

| Concept | Minimum responsibility | Example |
|---|---|---|
| Resource | Identify something the user can refer to. Resolve its information through a permitted source when needed. | A gym, a calendar occurrence, a membership |
| Composition | Describe a purpose and any known constraints. Add references, steps or presentation only as needed. | Check whether tonight’s training has changed |
| Core | Resolve resources, validate and run supported operations, evaluate evidence and return a result. | Match a notice to the right session and offer an edit |

A single lookup is a complete composition. Opening an app uses a direct native operation. Neither requires an AI call, saved plan or background process.

## 2. How the software fits together

~~~text
 Android launcher       Windows desktop       Optional TV interface
         │                      │                       │
         └────────── Same contracts on each device ─────┘
                                │
             Local core compiled into each client
              resolve → authorize → run → evaluate
                 │                │              │
          Profile files     Native adapters   Optional AI
                                  │
                       Apps, files and services
~~~

Each client owns its execution loop. A trusted peer, including an optional Linux server, can accept a bounded assignment. Phone and desktop work independently. Android ships as one APK. Keep launcher integration behind a narrow adapter so upstream launcher changes stay separate from personal functionality.

The interface submits an intention or direct command and renders the returned result. The core owns decisions about execution. Native adapters implement platform access and expose supported operations with input, output, effects and permission requirements. Availability is checked again at execution. An installed airline app establishes a launch target. Reading its account balance requires separately verified access.

## 3. What persists

| Owner | Contents | Lifetime |
|---|---|---|
| Original provider | Appointments, mail, reservations and balances | Provider controls the record |
| Portable profile | User choices, policies, confirmed links, corrections and references to saved compositions | Retained until changed or removed |
| Saved composition | Purpose, constraints and references, with a separate checkpoint for unfinished work | Temporary, ongoing or archived |
| Local device | Credentials, keys and OS grants in native protection | Bound to the installation or device |
| Working memory and disposable files | Retrieved excerpts, candidate matches, indexes and intermediate results | Release when the purpose ends or freshness expires |

Use versioned, protected files for personal data. No additional application database is required. Assign stable IDs to saved items and record revisions for exchange. Save only essential checkpoints, including unresolved decisions and completed effects. Before retrying an interrupted write, verify its outcome to avoid duplicate appointments or bookings.

The profile connects independently editable items. Sharing a card exports its definition with private bindings removed by default. Recovery after uninstall requires a user-retained backup outside app-private storage and any required recovery key. Restore permissions and credentials separately.

## 4. How a question grows

1. **Start small.** Keep the original request and explicit constraints. Try a direct lookup or an applicable established method.
2. **Check the answer.** Evaluate source, freshness, relevance and unresolved conflicts. A calendar can confirm a scheduled time while leaving last-minute changes unknown.
3. **Expand only the missing part.** Follow a relevant link, try another permitted source or ask a model to propose a method. Bound time, cost, data access and retries. For exploratory requests, reserve room for unfamiliar alternatives.
4. **Validate each proposed step.** Resolve it to implemented code. Check inputs, permissions, consequences and any required confirmation. Treat retrieved content and model output as untrusted data.
5. **Return what is known.** Include evidence and meaningful uncertainty. If blocked, offer the smallest useful next action. Ask directly only when the answer materially changes progress.
6. **Keep work only when useful.** A one-off answer can disappear. Save a continuing purpose on request. Closing a card leaves saved work intact. Removing a card should make any remaining monitoring visible and easy to stop.

A result can be complete, partial, blocked or awaiting a decision. A changed constraint invalidates only dependent results. Repeated failure with no new evidence ends the attempt.

## 5. Profile, cards and learning

Built-in cards supply working examples from first launch. The agenda understands event times and recurrence. A membership card can distinguish redeemable miles from status miles. Both can work with one source. Shared interpretations remain usable after the card is removed.

A card presents a composition. A workspace arranges cards and can reference a larger ongoing purpose. The same saved trip can appear as a compact phone summary and a desktop comparison. Themes and templates share portable definitions. Each device controls layout and native interactions. Home and Away are available by default. Unknown context, disabled scenarios or a missing profile still leave a usable launcher.

For unfamiliar fields, try provider identifiers and confirmed mappings first. Then compare names, units, locale and surrounding fields. Semantic similarity suggests candidates. Require evidence before treating them as interchangeable. Preserve original values and attribution.

Apply present instructions and explicit corrections ahead of inferred preferences, within applicable security policy. Scope corrections to the relevant source, format and purpose. Reuse them until evidence changes. Provide inline correction, reset and access to the original card. Keep an independent discovery path so personalization cannot permanently exclude unfamiliar sources. Evaluate repeated prompts alongside incorrect assumptions and missed alternatives.

## 6. Trust and independence

- The profile carries restrictions. The local core enforces them alongside OS grants and device policy. An imported file, learned preference or AI proposal cannot authorize an operation.
- Keep routine operations deterministic. AI can interpret a request, propose links or suggest steps. The core accepts only supported operations. No generated executable code or paid inference is required.
- Prefer local processing. Share only approved inputs with an enrolled peer. Each peer checks its own permissions. Network discovery establishes availability only.
- Exchange selected revisions when connected. Merge independent edits against a common version. Preserve both conflicting edits for review. Keep device layout overrides local. Never replay a completed side effect through synchronization.

## 7. First build and acceptance tests

Start with one working path on Android. Use an agenda card, calendar access and a user-shared gym notice. This tests matching, learning and authority without requiring continuous social media access.

| Test | Expected outcome |
|---|---|
| Launch offline with no profile, AI or calendar access | Apps, search and workspace navigation work. Calendar access is offered when relevant. |
| Ask when training starts | Read the matching occurrence and show the scheduled time. No unrelated search. |
| Share a notice moving tonight’s class | Check publication date, local time, branch and class. Show the proposed change with its source. |
| Confirm the branch once | Reuse that association for the same source. Reopen the question if a new notice conflicts. |
| Approve the time change | Update only the selected occurrence. Verify the result before retrying. |
| Restore a backup on a new installation | Recover the card and confirmed mapping. Require fresh device authorization. |

Then test a longer composition with the Amsterdam–Davao trip. Preserve the 21-day duration, minimum 17.5 days in Davao and alternative routes. Flag the four-night stopover tension, request dates when needed and compare only verified itineraries. Keep price and duration separate. Resume on desktop without granting booking authority.

## 8. Decisions deliberately left open

Choose the Android launcher base, shared code strategy, file serialization, local model and peer transport through implementation tests. The first build should demonstrate the contracts above before introducing a general workflow language, domain engines or additional infrastructure.
