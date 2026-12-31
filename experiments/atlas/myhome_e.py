"""Model E. Local synthetic replay only. Python 3."""
from itertools import combinations
signals = 'request changed related repeated idle'.split()
def groups(sizes):
    return [frozenset(g) for n in sizes for g in combinations(signals,n)]
rules=groups([1,2])
events=groups(range(6))
base=(rules[0],)
def fires(plan,event,allowed=True):
    return allowed and any(r<=event for r in plan)
def score(plan,labels):
    return sum(2 if e in labels else -1 for e in events if fires(plan,e))
def revise(plan,train,check,budget=20):
    options=[plan]+[plan+(r,) for r in rules if r not in plan]
    options.extend(plan[:i]+plan[i+1:] for i in range(1,len(plan)))
    p=max(options[:1+budget], key=lambda x:(score(x,train),-sum(map(len,x))))
    return p if score(p,check)>score(plan,check) else plan
def show(p,labels):
    print(' OR '.join(' + '.join(sorted(r)) for r in p),score(p,labels))
def history(pair):
    return {e for e in events if 'request' in e or set(pair.split())<=e}
if __name__=='__main__':
    train=history('changed related')
    check=train-{frozenset('changed related idle'.split())}
    p=revise(base,train,check)
    for x in [base,p]:show(x,check)
    assert p==base+(frozenset(['changed','related']),)
    assert revise(base,train,check,0)==base
    assert not fires(p,set(signals),False)
    assert not fires(p,{'related'})
    assert fires(p,{'changed','related'})
    shift=history('repeated idle')
    verify=shift-{frozenset('repeated idle changed'.split())}
    assert revise(base,train,verify)==base
    show(p,verify)
    for _ in range(2):
        p=revise(p,shift,verify)
        show(p,verify)
    assert p==base+(frozenset(['repeated','idle']),)
