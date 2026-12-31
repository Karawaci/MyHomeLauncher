# Data-Oriented Architecture and Computational Development

**MyHome · Working architecture decision · Research edition 02**

[Project handover](../MyHome-Handover.md) · [Computational Atlas](atlas/MyHome-Atlas.md) · [Runnable replay](../experiments/atlas/architecture_replay.py)

## Where to resume

**Data-oriented design is MyHome's primary physical design direction. Its extent can itself be computed.** Begin with the data an operation accesses, the transformations it performs, and the circumstances in which it runs. The same reasoning applies to the methods that organize and evaluate that work. An existing implementation may already suffice.

MyHome develops with the individual and in support of the individual. A launcher, an integrated note and a temporary travel comparison are possible ways to encounter it. The individual can recognize something privately, change direction or leave a thought unfinished. The system can stop without assigning a purpose, measuring value, learning or scheduling a follow-up.

This document records the direction agreed in research. The current code contains prototypes and bounded experiments. A general adaptive runtime remains to be demonstrated.

## What we have decided provisionally

| Question | Working answer | Still open |
|---|---|---|
| What shares a foundation? | A resource is anything that can participate. Computation applies operations involving participation. A relation describes how things participate and may itself be referenced. A method, its definition, an invocation and its history can each become resources when useful. | Which definitions need stable references, versions or executable bindings? |
| How far does data-oriented design extend? | Consider access patterns throughout. Choose physical changes at any scale, including no change, a single operation, a temporary group, a whole subsystem or a shared layout. | When does selecting a layout cost more than it saves? |
| Can architecture change through computation? | Plans, layouts, selectors and evaluation methods can themselves be examined and varied. A supplied selector can already switch arrangements. | Can a method discover a missing alternative or a new criterion independently? |
| How do other applications participate? | Use authorized references, queries, exports, events or delegated actions. Let the source perform work it already supports. | Freshness, offline behaviour, access and revocation depend on each interface. |
| What preserves continuity? | Identify which promises survive a change. Rebuild disposable views from permitted evidence and keep originals where required. | Test actual migration, interruption, source loss, deletion and device reconciliation. |
| What must exist initially? | A small execution capability can coexist with rich initial computational knowledge and a developing personal repertoire. | The smallest practical implementation remains an engineering question. |

The Atlas groups knowledge for readers. Neither its six views nor the examples below prescribe software modules, mandatory types or a single database.

## One operation, several physical arrangements

Consider reopening a trip comparison after adding a maximum journey duration. The individual need not explain why the limit matters.

1. **Start anywhere.** A note, a hotel arrival window, a fare or a broader vacation idea can initiate work. Keep the original expression available. A stopover may also be an independent destination.
2. **Locate the relevant material.** An authorized query can stand for a large external collection. Retrieve available candidates or delegate filtering. Record coverage and observation time if they affect the claim. An unavailable source leaves a gap.
3. **Choose the extent of reorganization.** For a handful of routes, scan the returned records directly. For repeated comparisons, project just candidate ID, duration, currency and fare into compact columns. Keep itinerary legs and hotel connections as relations. A multi-party relation can bind a fare to its dates, passenger conditions and route together.
4. **Combine partial results.** Filter comparable durations, join surviving IDs back to legs, then evaluate door-to-door feasibility. Preserve unknown transfers as unknown. Compare the broader accessible collection again when the limit changes. A previously hidden fourth option may qualify.
5. **Return control.** The individual may want one contrast, several alternatives, the original note or no interruption. A change to the physical plan gives no authority to alter a booking or reinterpret a preference.
6. **Let arrangements lapse independently.** Release temporary columns, retain an authorized query recipe, or retain nothing. Rerunning a live query answers a present question. Reproducing yesterday's fare requires historical evidence.

This is a proposed design trace. A single user-facing operation can span different layouts without forcing each elementary operation to understand all of them.

## Alternatives and selection

| Arrangement | Where to try it | What to include in a comparison |
|---|---|---|
| Existing application or direct scan | One-off work, small inputs, source-owned behaviour | Availability, latency, coverage and permission |
| Relational rows, indexes or materialized views | Versioned observations, joins and repeated retrieval | Build, writes, invalidation, consistency and recovery |
| Columnar subset or ECS component group | Repeated operations over similar fields | Extraction, missing values, membership churn and mapping back to records |
| Graph traversal or explicit multi-party relation | Alternative routes, shared evidence and overlapping roles | Fan-out, direction, time validity and duplicate evidence |
| Incremental computation, shared batch or deferred work | Overlapping requests, changed inputs, verification and discovery | Scheduling, cancellation, staleness and interference with foreground work |
| Device-local or distributed execution | Work near a source or a suitable device | Consent, transfer cost, disconnection and conflicting versions |

One conceptual resource may use several representations. One buffer can contain parts of many resources. A row offset is safe as a temporary handle only while its mapping holds. Preserve a source-scoped reference and revision when later reconstruction needs them. Similarity alone cannot establish identity.

The earlier alternatives remain available. Use a whole existing method, configure it, reuse selected parts, construct a new combination, or compute which mixture applies. A dynamic selector can choose a **fixed** plan for a particular interval. Selection need not run on every access. A system-wide physical strategy would need evidence across competing workloads.

## How a plan could develop

A method can start from available inputs, work backward from a desired result, inspect its own behaviour, try a variation or revisit an earlier arrangement. No fixed sequence is required. In a bounded implementation, a candidate could describe an operation version, input references, output behaviour, dependencies and allowed effects. Only the needed distinctions have to be represented. Execution still requires a compatible implementation.

For time alone, consider a planning horizon with expected reads R and writes W. A candidate view breaks even when

    R × (direct read time − view read time)
      > build + selection + verification + W × update overhead + retirement

Include reconstruction and transfer where applicable. Use the same time units. If one side is uncertain, compare scenarios, including no reuse. Memory, energy, attention and personal consequences can remain separate. This expression is a candidate estimate, never a universal measure of contribution.

An earlier timing investigation found that pricing only the current read repeatedly favoured a full scan. A simple rule that reconsidered construction after three uses did better in that workload. The original timing harness is absent from this snapshot. Treat this as a historical observation. Forecasting reuse is one response. Grouping pending operations, changing the observation window, reusing part of an index or keeping the scan are other responses.

The selector itself can be compared with direct execution. Reconsider it on changed workload, stale evidence, a correction, a discrepancy or occasional review. Spare capacity permits investigation without requiring it. A deferred opportunity may be combined, reconstructed or forgotten.

### Changing a computation safely

* Vary a parameter, grouping, layout or selected operation while keeping an intact reference available where feasible. Removing one part can hide the value of a combination. Try adding and removing groups in both directions.
* Compare permitted side-effect-free runs on the same input versions. Check missing values, order, exceptions, old references and any effects the caller relies on. Equivalent outputs on one sample leave other circumstances open.
* For a durable migration, build a candidate alongside the active version, replay intervening changes, verify and switch atomically where supported. Retain a permitted recovery path. Invalidate dependent copies when access ends or deletion applies. Rollback must respect deletions.
* Keep enforcement of authority, resource ceilings and cancellation outside the candidate's control. A method may estimate a smaller budget or omit battery from a local arithmetic comparison. It cannot grant itself access or override the device.
* A signal that a person opened a card establishes exposure at most. It cannot authorize action or establish benefit. A performance improvement and a change to the person's experience require different evidence.

These are design recommendations for consequential changes. They impose no general requirement to retain history or continuously evaluate activity.

## Evidence and limits

### Reproducible SQLite example

From the repository root run `python3 experiments/atlas/architecture_replay.py` with assertions enabled. The script uses synthetic in-memory data. Each policy starts with 100 originals and serves 60 reads across three equal phases with zero, ten and zero edits per read. The adaptive policy builds at the third quiet read and suspends after three write-heavy intervals. The researcher supplied the policy.

| Policy | Direct reads | View reads | Rows built | View updates | Rows removed | Total view row changes |
|---|---:|---:|---:|---:|---:|---:|
| Direct | 60 | 0 | 0 | 0 | 0 | 0 |
| Always maintain | 0 | 60 | 100 | 200 | 0 | 300 |
| Adaptive | 22 | 38 | 200 | 30 | 100 | 330 |

All 60 reads per policy matched an independent in-memory reference. Every original remained available in the revision table. Neither populated latest-only view contained an original at the end. That distinction matters when the user asks to revisit earlier wording.

Counting updates alone favours adaptation. Counting builds and removals reverses the comparison for total logical view changes. These counts exclude shared revision writes and measure neither physical I/O nor elapsed time. The test switches a derived view within one process. It leaves crash recovery, concurrency, cross-device continuity and autonomous policy development open.

### Earlier evidence

* [LivePreview](../windows/MyHome.Connectivity/LivePreview.cs) deliberately replaces pending snapshots for one viewer and item. Committed revisions and commands require different delivery guarantees. This is a concrete example of choosing organization by behaviour.
* [Delayed replay](../experiments/atlas/delayed.py) and [results](../experiments/atlas/delayed-results.txt) show 2,100 candidate checks in fixed order versus 220 using recent confirmed matches. Full history recovered a returning pair on the first attempt. Candidate counts do not measure total execution cost.
* [Evaluation](../experiments/atlas/evaluation.py) and [results](../experiments/atlas/evaluation-results.txt) show that adding three-field parity tests recovered an inaccessible synthetic rule in 200 trials. A stricter threshold accepted 139. Researchers supplied the additional operations, thresholds and reference. No personal objective was discovered.
* [Atlas sources](atlas/MyHome-Atlas.md) identify candidate technologies. Compare [SQLite planning](https://www.sqlite.org/queryplanner.html), [Arrow layouts](https://arrow.apache.org/docs/format/Columnar.html) and [Flecs relationships](https://www.flecs.dev/flecs/md_docs_2Relationships.html) for the relevant part of a workload. Their inclusion records alternatives for investigation.

## Next engineering decision

Run the same trace against direct access, an existing database index, an always-maintained view and a selector allowed to keep the current plan. Vary read bursts, late updates, source loss and changes to what the user asks to retrieve. Include a short workload where construction cannot pay back. Measure full elapsed time, tail latency, memory, rebuilds and selection overhead separately. Check continuity after restarts, correction and deletion.

Then compare a supplied selector with one that can propose a new grouping from earlier traces. Keep the audit workload separate. Record what the investigator supplied, what the system selected or constructed, what remained observable to the individual and what remains unknown. A decision to keep the original arrangement is a valid result.
