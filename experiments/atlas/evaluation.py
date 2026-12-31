"""Python 3. Synthetic only. Run python3 evaluation.py."""
from random import Random
from itertools import combinations
import csv
from pathlib import Path

def fit(rows, signal,width):
    known=[(x,y) for x,y in zip(rows,signal) if y is not None]
    if not known: return None
    def score(i): return sum(x[i]==y for x,y in known)/len(known)
    i=max(range(width),key=score)
    return i,score(i)

def run(seed,case,expand=False,threshold=24):
    r=Random(seed)
    rows=[]
    for _ in range(128):
        x=[r.randrange(2) for _ in range(5)]
        rows.append(x+[a^b for a,b in combinations(x,2)]+[a&b for a,b in combinations(x,2)])
    width=35 if expand else 25
    old,now=r.sample(range(5,15),2)
    if case=='stable': now=old
    if case=='null':
        old=now=None
    def observe(i,p=0):
        return [r.randrange(2) if i is None else x[i]^int(r.random()<p) for x in rows[:64]]
    if expand:
        for x in rows: x.extend(a^b^c for a,b,c in combinations(x[:5],3))
    if case=="outside":
        now=25
        if not expand:
            for x in rows: x.append(x[0]^x[1]^x[2])
    past=observe(old,.05)
    # disagreement between two computations over fields i and j
    diff=observe(now if case!='misleading' else old)
    later=observe(now,.12)
    replies=[y if r.random()<.14 else None for y in observe(now,.05)]
    if case=='silent': replies=[None]*64
    if case=='private': later=replies=[None]*64
    # Public signals frozen before any audit. A favors balanced partitions.
    a=min(range(width),key=lambda i:abs(sum(x[i] for x in rows[:64])-32))
    choices={'A':a}
    for name,s in zip('BCDE',[past,diff,later,replies]):
        result=fit(rows,s,width)
        choices[name]=result[0] if result else None
    # F routes using observed signals only. Require independent confirmation.
    valid=[(x,y) for x,y in zip(rows[32:64],later[32:]) if y is not None]
    pool={a}
    for s in [past,diff,later,replies]:
        result=fit(rows[:32],s[:32],width)
        if result: pool.add(result[0])
    def hits(i): return sum(x[i]==y for x,y in valid)
    best=max(sorted(pool),key=hits)
    choices['F']=best if valid and hits(best)>=threshold else None
    truth=[r.randrange(2) if now is None else x[now] for x in rows[64:]]
    for m,i in choices.items():
        yield case,seed,m,i,None if i is None else sum(x[i]==y for x,y in zip(rows[64:],truth))

if __name__=='__main__':
    with Path(__file__).with_name('evaluation.csv').open('w',newline='') as f:
        out=csv.writer(f)
        out.writerow(['case','seed','model','column','matches_of_64'])
        for case in ['stable','shift','misleading','silent','private','outside','null']:
            data=[row for seed in range(200) for row in run(seed,case)]
            out.writerows(data)
            print(case,end=' ')
            for model in 'ABCDEF':
                scores=[v for _,_,m,_,v in data if m==model and v is not None]
                print(model,len(scores),round(sum(scores)/len(scores)/.64,1) if scores else '-',end=' | ')
                if case=='private' and model=='F': assert not scores
                if case=='silent' and model=='E': assert not scores
            print()
    for case in ['outside','null','shift']:
        for expand,threshold in [(False,28),(True,24),(True,28)]:
            scores=[v for seed in range(200) for _,_,m,_,v in run(seed,case,expand,threshold) if m=='F' and v is not None]
            print(case,expand,threshold,len(scores),sum(scores),64*len(scores))
