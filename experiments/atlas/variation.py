"""Explore category additions offline. Keep candidate evidence in memory."""
from itertools import combinations
from statistics import median
from time import perf_counter_ns

def explore(options, evaluate, budget=64, depth=2):
    # evaluate returns coverage, goal evidence (True, False or unknown)
    trials = {}
    for size in range(min(depth, len(options))+1):
        for keys in combinations(sorted(options), size):
            if len(trials) >= budget:
                return trials, 'budget'
            costs = []
            for _ in range(7):
                start = perf_counter_ns()
                coverage, evidence = evaluate(frozenset(keys))
                costs.append(perf_counter_ns()-start)
            trials[keys] = coverage, evidence, median(costs)/1e6
    return trials, 'scope exhausted'
