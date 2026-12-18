"""Require snapshots for every current definition; protect previous snapshots in CI."""
import json, pathlib, subprocess, argparse, re
ROOT=pathlib.Path(__file__).resolve().parents[1]
DATA=ROOT/'resources-data'
PATHS='alg stat prob calc la anly golf gdb ml base tourcast-metrics derived-metrics'.split()
def read(p): return json.loads(p.read_text())
def version(s):
    if not re.fullmatch(r'(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)',s): raise ValueError(s)
    return tuple(map(int,s.split('.')))
def check(base=None):
    history={}
    for p in sorted((DATA/'history').glob('*.json')):
        for key, versions in read(p).items():
            for v,e in versions.items():
                if e['id']!=key or e['version']!=v or (key,v) in history: raise ValueError('Invalid snapshot '+key)
                version(v); history[key,v]=e
    current={}
    for name in PATHS:
        for e in read(DATA/(name+'.json')):
            key,v=e['id'],e['version']
            if key in current: raise ValueError('Duplicate '+key)
            current[key]=e
            if history.get((key,v))!=e: raise ValueError('Missing or changed snapshot '+key)
            if version(v)!=max(version(x) for k,x in history if k==key): raise ValueError('Version rollback '+key)
    if base:
        paths=subprocess.check_output(['git','ls-tree','-r','--name-only',base,'resources-data/history'],cwd=ROOT,text=True).splitlines()
        for p in paths:
            old=subprocess.check_output(['git','show',base+':'+p],cwd=ROOT)
            if not (ROOT/p).exists() or (ROOT/p).read_bytes()!=old: raise ValueError('Historical snapshot modified '+p)
    print(f'Validated {len(current)} current definitions and {len(history)} snapshots')
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--base');check(p.parse_args().base)
