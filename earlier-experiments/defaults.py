from itertools import permutations
def evaluate(facts,defaults):
 if 'visit' not in facts:return 'idle'
 if 'closure' in facts:return 'conflict'
 if 'regular' in facts:return 'open'
 if 'holiday' in facts and (defaults or 'past' in facts):return 'verify'
 return 'unknown'
cases=[('visit holiday','verify'),('visit holiday past','verify'),('visit holiday regular past','open'),('visit holiday closure','conflict'),('holiday past','idle'),('visit','unknown')]
for defaults in [False,True]:
 print('default rule',defaults)
 for inputs,outcome in cases:
  answers=set()
  for order in permutations(inputs.split()):
   state=set()
   for key in order:
    state.add(key)
    answer=evaluate(state,defaults)
   answers.add(answer)
  print(inputs,answers,answers=={outcome})
  if defaults:assert answers=={outcome}
