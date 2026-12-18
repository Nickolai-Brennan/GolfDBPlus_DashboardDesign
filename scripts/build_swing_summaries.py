"""Offline TOURCAST summary builder; no inferred clubs or unverified unit conversions."""
import base64,gzip,json,math,statistics,hashlib,argparse
from pathlib import Path
def decode(path):
    a=json.loads(Path(path).read_text()); n=a.get('envelope',a)['data']['shotDetailsV4Compressed']
    with gzip.GzipFile(fileobj=__import__('io').BytesIO(base64.b64decode(n['payload'],validate=True))) as f:
        raw=f.read(32*1024*1024+1)
    if len(raw)>32*1024*1024: raise ValueError('Payload too large')
    d=json.loads(raw)
    if d['id']!=n['id']: raise ValueError('Identity mismatch')
    return d
def rows(d,season):
    for h in d['holes']:
        for s in h['strokes']:
            if s['strokeType']!='STROKE': continue
            r=s.get('radarData') or {}
            category='OTT (club unknown)' if s.get('fromLocationCode')=='OTB' else 'Unclassified'
            vals={k:r[k] for k in ('ballSpeed','clubSpeed','smashFactor','launchSpin','apexHeight') if isinstance(r.get(k),(int,float)) and math.isfinite(r[k]) and r[k]>0}
            yield dict(id=':'.join(map(str,[d['tournamentId'],d['playerId'],d['round'],h['holeNumber'],s['strokeNumber']])),player=str(d['playerId']),event=d['tournamentId'],season=season,category=category,values=vals)
def summarize(items):
    out={}
    for k in ('ballSpeed','clubSpeed','smashFactor','launchSpin','apexHeight'):
        a=[r['values'][k] for r in items if k in r['values']]
        out[k]={'n':len(a),'mean':statistics.mean(a) if a else None,'sd':statistics.stdev(a) if len(a)>1 else None}
    return {'n':len(items),'metrics':out}
def build(manifest):
    groups={}; seen=set()
    for item in manifest:
        for r in rows(decode(item['path']),int(item['season'])):
            if r['id'] in seen: raise ValueError('Duplicate stroke '+r['id'])
            seen.add(r['id'])
            for scope,key in [('Event',r['event']),('Season',str(r['season'])),('Career','all')]:
                groups.setdefault((r['player'],scope,key,r['category']),[]).append(r)
    return [{'player':p,'scope':s,'key':k,'category':c,**summarize(v)} for (p,s,k,c),v in sorted(groups.items())]
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('manifest');p.add_argument('output');a=p.parse_args()
    result=build(json.loads(Path(a.manifest).read_text()))
    payload=json.dumps({'schemaVersion':1,'units':'source units; unverified','summaries':result},sort_keys=True)
    target=Path(a.output);target.parent.mkdir(parents=True,exist_ok=True);target.write_text(payload)
    print('Summary SHA256:',hashlib.sha256(payload.encode()).hexdigest())
