"""Create SHA-256 manifest for the exact static release tree."""
import hashlib,json,os,pathlib
root=pathlib.Path('dist')
target=root/'release-manifest.json'
files={}
for p in sorted(root.rglob('*')):
    if p.is_file() and p!=target:
        files[p.relative_to(root).as_posix()]={'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'bytes':p.stat().st_size}
assert 'resources.html' in files and 'handbook/search/search_index.json' in files
target.write_text(json.dumps({'commit':os.environ.get('GITHUB_SHA','local'),'files':files},indent=2)+'\n')
