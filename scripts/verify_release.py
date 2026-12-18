"""Verify exact release contents and canonical documentation coverage."""
import hashlib,json,pathlib,os
from urllib.parse import unquote,urlsplit
from check_registry_history import DATA,PATHS,read
root=pathlib.Path('dist').resolve()
manifest=read(root/'release-manifest.json')
assert manifest['commit']==os.environ.get('GITHUB_SHA','local')
actual={p.relative_to(root).as_posix():{'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'bytes':p.stat().st_size} for p in root.rglob('*') if p.is_file() and p!=root/'release-manifest.json'}
assert actual==manifest['files'],'Release file or checksum mismatch'
handbook=root/'handbook'
docs=read(handbook/'search/search_index.json')['docs']
locations={d['location'].split('#')[0].rstrip('/') for d in docs}
for name in PATHS:
    kind='metrics' if 'metrics' in name else 'formulas'
    for e in read(DATA/(name+'.json')):
        assert f"generated/{kind}/{e['id']}" in locations,e['id']
for name in ('algebra','statistics','analytics','calculus'):
    assert f'mathematics/{name}' in locations,name
for d in docs:
    u=urlsplit(d['location'])
    assert not u.scheme and not u.netloc
    p=(handbook/unquote(u.path)).resolve()
    assert p.is_relative_to(handbook)
    assert p.is_file() or (p/'index.html').is_file(),d['location']
print(f'Verified {len(actual)} checksums and {len(docs)} search records')
