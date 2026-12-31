# 01 · Data, participation and computation

Working design for MyHome · [Research edition 02](https://github.com/Karawaci/MyHomeLauncher/blob/4ad7a281665179573a5f885bc59b8338b493be89/docs/data-oriented-architecture.md) · [Executable comparison](../experiments/recall.cjs)

## Start with a promise

Someone writes “Aquarium 150”. Later they may want the original words, the current wording, both together, or nothing. They might privately recognise a price, a dimension or an association nobody else knows. Saving the note does not commit them to an interpretation, monitoring or a future interruption.

**Working decision** — design around the data each operation needs and the changes it must preserve. Let the extent of reorganisation vary from zero to shared structures across operations. Apply that reasoning to planning and evaluation too. The launcher is one possible caller.

## What must survive a change of plan?

| Request | Required evidence | Failure to avoid |
|---|---|---|
| Recall original | Authorised first revision or a source guarantee of original wording | Calling the oldest surviving copy the original |
| Recall current | Current source version under the source's ordering rules | Treating the last arrival as the latest revision |
| Compare both | Compatible scope and versions for both reads | Mixing snapshots or assuming similar text establishes identity |
| Forget | Scope of deletion and any dependent copies | Rebuilding deleted content from an old view or backup |

A later clarification can be a separate linked observation. Only an edit changes the note's wording. An unavailable source, a missing revision and a deletion may require different handling, even when the caller can only be told that recall is unavailable.

## From participation to execution

These distinctions describe decisions. They need no universal record format.

1. **Identify the participation needed.** A reference can stand for an external note. If the application can return both versions, delegate the query within the caller's authority. Leave unrelated material there. A local copy needs a reason and permission.
2. **Describe the operation.** For recall, distinguish the requested role (original or current), scope, version requirements, allowed effects and acceptable absence. A method definition can be referenced by another method. An invocation binds it to actual inputs and an available implementation. The definition cannot grant access.
3. **Choose the work.** Start with a valid existing path. Combine compatible requests when one traversal can produce both answers. Reject a shared scan if it would read unauthorised records. An indexed lookup may serve one request while a temporary projection serves another.
4. **Return the answer and release temporary data.** Keep references for reconstruction only where needed and permitted. A revision reference outlives a temporary row offset only while the source honours it. No execution history is required for ordinary recall.
5. **Reconsider only where warranted.** Compare a proposed plan against the existing path on the same permitted inputs. Include planning, extraction, maintenance, recovery and retirement. Keep authority, cancellation and device limits outside the selector. A fixed plan can remain in place.

One operation can use several arrangements. Several operations can also determine one arrangement together. For example, an original and current request can share one pass. Two requests under different permissions may have to remain separate even when text and timing match.

## First replay

Run `node experiments/recall.cjs` with Node 24. Verified using Node 24.22.3 and built-in SQLite. All records are synthetic. Each plan starts with 100 notes. The short trace asks for both versions of one note. The longer trace alternates one ID and all 100 IDs twice. Revision 3 arrives before revision 2, then the note is deleted. No writes occur within a batch.

| Plan | Short queries / rows returned | Longer queries / rows returned | Longer answers checked |
|---|---:|---:|---:|
| Direct point queries | 2 / 2 | 404 / 402 | 404 |
| Same queries with an index | 2 / 2 | 404 / 402 | 404 |
| Shared scan each batch | 1 / 100 | 4 / 402 | 404 |
| Point queries for one ID, shared scan for all | 2 / 2 | 6 / 204 | 404 |

All answers matched a separate in-memory reference, including two absent answers after deletion. The mixed rule was supplied. It avoids transferring unrelated rows in the narrow batches and avoids returning the same revision twice in broad batches. The shared scan reads all authorised rows, including intermediate revisions. Longer histories could reverse the advantage.

Counts cover SELECT calls and rows delivered to JavaScript. They omit internal SQLite work, index construction, bytes, memory and elapsed time. Equal counts cannot distinguish the two point plans. The replay assumes complete local history until deletion, integer revisions, single-process execution and permission to scan the entire fixture. It tests logical absence after deletion, not durable erasure, revocation or recovery. It says nothing about personal benefit.

## References and next decisions

- [SQLite query planning](https://www.sqlite.org/queryplanner.html) provides a baseline for indexed retrieval. Inspect actual query plans before adding a competing selector.
- [W3C PROV-DM](https://www.w3.org/TR/prov-dm/) distinguishes entities, activities and derivations. Use those distinctions when reconstruction matters. Test whether a source revision alone suffices.
- [Arrow columnar layout](https://arrow.apache.org/docs/format/Columnar.html) is a candidate when many requests scan IDs and revisions without needing every body. Compare extraction and joining costs with direct access.
- [River progressive validation](https://riverml.xyz/latest/api/evaluate/progressive-val-score/) informs chronological tests. Freeze each plan choice before observing its cost. Later evidence can inform subsequent decisions.

Next compare the [edition 02 maintained view](https://github.com/Karawaci/MyHomeLauncher/blob/4ad7a281665179573a5f885bc59b8338b493be89/experiments/atlas/architecture_replay.py) with these paths. A latest-only view needs another path for originals. Vary history depth, request overlap, revocation, source loss and restarts. Measure latency distributions, memory and maintenance separately. Give a candidate selector earlier traces to propose groupings, then test on unseen workloads against keeping the existing plan. Report when the alternatives cannot be distinguished.
