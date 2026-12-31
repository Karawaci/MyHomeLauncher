"""Synthetic replay. Run beside variation.py and myhome_e.py with Python 3."""
from variation import explore
from myhome_e import base, revise, history, show
from itertools import combinations
from random import Random
from collections import Counter
from timeit import repeat
from statistics import median
rng=Random(42)
bits=range(8)
rows=list(range(256))
pairs=list(combinations(bits,2))
def parity(x,g):
    return sum((x>>i)&1 for i in g)%2
# Initial observation before any later target. Preserve unlabeled traces or recipes.
trials,_=explore(bits,lambda g:(sum(parity(x,g) for x in rows),None))
assert all(trials[p][:2]==(128,None) for p in pairs)
traces={p:bytes(parity(x,p) for x in rows) for p in pairs}
# Later a ninth signal arrives. Match each prior trace combined with that signal.
z=[rng.randrange(2) for x in rows]
def candidates(pool,y,ids):
    return [p for p in pool if all(traces[p][x]^z[x]==y[x] for x in ids)]
for n in (4,8,16):
    counts=Counter()
    for p in pairs:
        y=[v^w for v,w in zip(traces[p],z)]
        for _ in range(20):
            rng.shuffle(rows)
            c=candidates(pairs,y,rows[:n])
            assert p in c
            counts['unique' if len(c)==1 else 'ambiguous']+=1
            if len(c)==1:
                assert candidates(c,y,rows[n:])
            noise=[rng.randrange(2) for x in rows]
            nc=candidates(pairs,noise,rows[:n])
            counts['noise fits']+=bool(nc)
            counts['noise survives']+=bool(candidates(nc,noise,rows[n:]))
    print(n,counts)
# Learn which pair to try first from past verified matches, or mere co-occurrence.
# Three regimes, 60 requests each. A ubiquitous unrelated pair is also present.
a,b=pairs[6],pairs[20]
tasks=[a]*60+[b]*60+[a]*60
logs=[]
for p in tasks:
    y=[v^w for v,w in zip(traces[p],z)]
    obs=set(p)|{0,1}
    logs.append((obs,y))
for mode in ('fixed','frequency','verified','recent','recent+evict'):
    counts=Counter()
    cache=set()
    history_log=[]
    for i,(obs,y) in enumerate(logs):
        if mode.startswith('recent'):
            counts=Counter(history_log[-8:])
            if mode.endswith('evict'): cache=set(counts)
        order=sorted(pairs,key=lambda p:-counts[p])
        for j,p in enumerate(order,1):
            if candidates([p],y,range(256)): break
        else: raise AssertionError
        assert p==tasks[i]
        history_log.append(p)
        if mode=='frequency': counts.update(combinations(sorted(obs),2))
        elif mode=='verified': counts[p]+=1
        if i==0: checks=builds=peak=0; switches=[]
        if i%60==0: switches.append(j)
        checks+=j
        builds+=p not in cache
        cache.add(p)
        peak=max(peak,len(cache))
    print(mode,checks,switches,builds,peak)
# Compare actual trace materialization with recipe rebuild and lookup.
def rebuild():
    return bytes(parity(x,a) for x in range(256))
assert rebuild()==traces[a]
for f in (rebuild,lambda:traces[a],lambda:sorted(pairs,key=lambda p:-counts[p])):
    print('median us',round(median(repeat(f,number=1000,repeat=7))*1000,3))
# Prior baseline, shift from pair to triple beyond its original vocabulary.
for g in ['changed related','changed related idle']:
    labels=history(g)
    plan=revise(base,labels,labels)
    show(plan,labels)
    print('perfect score',2*len(labels))
def replay(mode):
    seen=[]
    order=pairs
    for obs,y in logs:
        if mode=='recent':
            freq=Counter(seen[-8:])
            order=sorted(pairs,key=lambda p:-freq[p])
        if mode=='last' and seen:
            order=[seen[-1]]+[p for p in pairs if p!=seen[-1]]
        for p in order:
            if candidates([p],y,range(256)): break
        seen.append(p)
    assert seen==tasks
for mode in ('fixed','recent','last'):
    print(mode,'ms',round(median(repeat(lambda:replay(mode),number=3,repeat=9))*1000/3,3))
# Detect residual errors, expand rule size and retry with the old model's score.
import myhome_e as m
original=m.rules
try:
    if m.score(plan,labels)<2*len(labels):
        m.rules=m.groups([1,2,3])
        plan=revise(base,labels,labels,budget=len(m.rules))
        show(plan,labels)
        assert m.score(plan,labels)==36
finally:
    m.rules=original
# Remove streaks without changing overall frequencies.
rng.shuffle(logs)
tasks=[candidates(pairs,y,range(256))[0] for _,y in logs]
for mode in ('fixed','recent','last'):
    print('mixed',mode,'ms',round(median(repeat(lambda:replay(mode),number=3,repeat=9))*1000/3,3))
