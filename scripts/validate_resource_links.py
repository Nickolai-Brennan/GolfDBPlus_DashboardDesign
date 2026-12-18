"""Validate canonical formula references and reverse indexes."""
from check_registry_history import DATA, PATHS, read
from collections import defaultdict
formulas={}
metrics=[]
for p in PATHS:
    for e in read(DATA/(p+'.json')):
        if 'workedExample' in e: formulas[e['id']]=e
        else: metrics.append(e)
reverse=defaultdict(set)
for key,e in formulas.items():
    for model in e['models']: reverse[model].add(key)
actual={k:set(v) for k,v in read(DATA/'model-dependencies.json').items()}
assert dict(reverse)==actual, 'Reverse model index mismatch'
for e in metrics:
    assert set(e['formulaIds'])<=formulas.keys(), e['id']
index=read(DATA/'search-index.json')
assert len(index)==len(formulas) and {e['id'] for e in index}==formulas.keys(), 'Search index mismatch'
print('Cross references validated')
