"""Archive authorized read requests and summarize normalized range shots."""
import argparse,json,hashlib,pathlib,time,os,math,statistics
from urllib.parse import urlsplit
from urllib.request import Request,HTTPRedirectHandler,build_opener
from urllib.error import HTTPError,URLError
class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self,*args,**kwargs): return None
def save(path,data):
    path.parent.mkdir(parents=True,exist_ok=True)
    tmp=path.with_suffix(path.suffix+'.tmp');tmp.write_bytes(data);tmp.replace(path)
def digest(data): return hashlib.sha256(data).hexdigest()
def encode(obj): return json.dumps(obj,sort_keys=True,indent=2,allow_nan=False).encode()
def acquire(config,root):
    opener=build_opener(NoRedirect());allowed=set(config['allowed_hosts'])
    for job in config['jobs']:
        url=job['url'];u=urlsplit(url)
        if u.scheme!='https' or u.hostname not in allowed or u.username or u.password: raise ValueError('Unapproved URL')
        method=job.get('method','GET').upper()
        if method not in ('GET','POST') or (method=='POST' and job.get('authorized_read_only') is not True): raise ValueError('Read-only requests only')
        key=digest(encode(job));raw=root/'raw'/f'{key}.json';meta=root/'manifest'/f'{key}.json'
        if raw.exists() and meta.exists() and json.loads(meta.read_text()).get('sha256')==digest(raw.read_bytes()):continue
        headers={'Accept':'application/json'}
        for name,env in config.get('header_env',{}).items():headers[name]=os.environ[env]
        body=encode(job['body']) if method=='POST' else None
        if body:headers['Content-Type']='application/json'
        for attempt in range(4):
            time.sleep(max(1,config.get('interval',2)))
            try:
                with opener.open(Request(url,data=body,headers=headers,method=method),timeout=30) as response:data=response.read(32*1024*1024+1)
                if len(data)>32*1024*1024:raise ValueError('Response too large')
                obj=json.loads(data)
                if isinstance(obj,dict) and obj.get('errors'):raise ValueError('API returned errors')
                save(raw,data);save(meta,encode({'job_id':key,'sha256':digest(data),'captured_at':time.time(),'event':job.get('event'),'player':job.get('player'),'session':job.get('session')}));break
            except HTTPError as e:
                if e.code not in (408,429,500,502,503,504) or attempt==3:raise
                retry=e.headers.get('Retry-After','');time.sleep(max(2**attempt,int(retry) if retry.isdigit() else 0))
            except URLError:
                if attempt==3:raise
                time.sleep(2**attempt)
def band(y):
    for lo,hi in [(0,50),(50,100),(100,150),(150,200),(200,250),(250,300)]:
        if lo<=y<hi:return f'{lo}-{hi} yd (upper exclusive)'
    return '300+ yd' if y>=300 else 'unknown'
def summarize(rows):
    groups={};seen=set()
    for r in rows:
        key=tuple(str(r[k]) for k in ('event','player','session','shot'))
        if key in seen:raise ValueError('Duplicate shot '+str(key))
        seen.add(key);y=r.get('carry_yd');b=band(y) if isinstance(y,(float,int)) and math.isfinite(y) and y>=0 else 'unknown'
        for scope,ids in [('session',key[:3]),('event',key[:2]),('season',(str(r['season']),key[1])),('player',(key[1],))]:
            groups.setdefault((scope,ids,b),[]).append(r)
    result=[]
    for (scope,ids,b),rs in sorted(groups.items()):
        metrics={}
        for k in ('carry_yd','ball_speed','apex','curve','launch_angle','landing_angle'):
            a=[r[k] for r in rs if isinstance(r.get(k),(int,float)) and math.isfinite(r[k]) and (k not in ('carry_yd','ball_speed','apex') or r[k]>0)]
            metrics[k]={'n':len(a),'mean':statistics.mean(a) if a else None,'sd':statistics.stdev(a) if len(a)>1 else None}
        result.append({'scope':scope,'ids':ids,'carry_band':b,'shots':len(rs),'metrics':metrics})
    return result
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('mode',choices=['acquire','summarize']);p.add_argument('input',type=pathlib.Path);p.add_argument('output',type=pathlib.Path);a=p.parse_args();obj=json.loads(a.input.read_text())
    if a.mode=='acquire':acquire(obj,a.output)
    else:save(a.output,encode(summarize(obj)))
