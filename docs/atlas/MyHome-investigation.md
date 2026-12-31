# MyHome investigation review

[Open the Computational Atlas](MyHome-Atlas.html) · [Editable reference](MyHome-Atlas.md)
Working synthesis of investigations 1–13 and the follow-up on outcomes. No implementation choices are locked in.

MyHome brings the applications and services a person already uses into one workspace. It should make everyday tasks easier and help the person discover useful possibilities they did not know to request.

## Standing principle for investigations

Participation can precede recognition of its significance. The individual and MyHome may each understand different parts, or neither may have a purpose yet. Start by examining what changes or becomes possible. Evaluate significance when it matters for the support under consideration.

For example, removing a step may preserve every tested output. That establishes equivalence on those tests. Its contribution to later combinations or to something the individual recognizes privately remains open. The same caution applies when a score improves.

## Working model

MyProfile, resources and circumstances are overlapping ways of looking at what is available. Orient, Explore, Understand, Evaluate, Act and Interact describe behaviour. Remember, Protect and Improve apply throughout. These words do not specify modules, storage boundaries or a mandatory execution order.

## Evidence map

| Investigations | What to keep testing | Scripts |
|---|---|---|
| Foundations and identity | Keep source, scope and alternative interpretations available when a mistaken match matters. | experiment, identity, compare, foundations |
| 1–2 | A value can reveal a connection. Confirm the subject, meaning and applicable time before relying on it. | gym, values |
| 3–5 | Share repeated work. Preserve distinct evidence, exceptions and events needed for the question. Recheck excluded candidates. | groups, paths, reuse |
| 6–9 | Compare representations per workload. Measure lookup, updates, recovery and maintenance together. | mechanics, change, recovery |
| 10–12 | Test how an answer affects a decision. A default can save questions and propagate errors. Offer scoped correction. | interactions, scope, choices, sufficient |
| 13 | Report actual coverage. Occasionally compare the familiar answer with a wider search. | breadth |
| Outcome test | Compare feasible options before and after a finding. Include hidden costs, joint changes and uncertainty. | outcome |

## What remains unproven

The examples use constructed cases, known identities and supplied interpretations. Optimal means best within the simulated choices. The experiments do not establish human preferences, interruption tolerance, actual discovery rates, battery use or native Windows and Android performance. Existing measurements compare specific implementations. The graph exercise counts visits, and the SQLite triples exercise measures one schema. Neither benchmarks a native graph database.

## Next comparison

For each scenario, compare direct help, a wider silent check and an optional alternative. Record whether the user gained a feasible option, avoided a loss, understood a trade-off or found the interruption unwelcome. Include cases where the original choice remains best. Keep permission boundaries constant. A click alone cannot establish value.

## Reproduction

Extract the archive. Run each named Python script from the extracted directory with Python 3 and assertions enabled. Keep the files together because some import earlier experiments. The mechanics, change and recovery scripts use NumPy. SQLite JSON support is required for mechanics. Text outputs are sample runs. Timing, SQLite plans and unordered output can vary.

The timing experiment (timing.py) compares polling intervals, passive presentation and alerts under idealized timing assumptions. It also checks recurring blind spots at equal lookup cost.

## Closing comparison

The final experiment (closure.py) compares familiar choices, fallback searches, optimistic bounds and full search over 24 tiny synthetic cases. The separate repeated search experiment uses invented probabilities for 200 runs of 120 checks per scenario. The two experiments measure different things. No user satisfaction or real-world effectiveness is inferred.

Use three questions when judging a proposal. Can the user do what they asked? Could another option materially improve the outcome? Would drawing attention to it now help? In the finite test, checking alternatives only when necessary for feasibility missed nine non-dominated alternatives. At equal cost, spreading checks uniformly missed slightly fewer alternatives but left some feasible plans undiscovered. Estimated bounds saved no work here. A fixed strategy was strongest for a stable, known source. Recent observations helped after simulated changes.

| Research approach | Contribution and limit |
|---|---|
| Constraint programming and multi-objective optimization | Search combinations and preserve trade-offs. Tested by small exact enumeration. |
| Case-based and abductive reasoning | Reuse familiar examples or propose explanations. Recheck assumptions against current circumstances. |
| Bayesian decisions and probabilistic programming | Estimate benefits of resolving uncertainty. Probabilities need calibration. A modeling language alone supplies no evidence. |
| Contextual bandits and reinforcement learning | Choose where to check or learn longer-term policies. Only ordinary two-arm Thompson sampling was tested. Feedback bias and downstream consequences remain unmeasured. |
| Information foraging and active inference | Model search costs or changing beliefs. No need established for a complete agent model. |
| Evolutionary search, novelty search and quality-diversity | Generate diverse alternatives when enumeration is infeasible. Test feasibility and validate every generated proposal. |
| Causal inference and truth maintenance | Distinguish impact from correlation and revisit unsupported conclusions. No causal effect on people has been established. |

This closes the comparative investigation. No permanent technical choices follow from these examples.
