// Browser-side archive decoder and conservative comparison engine.
export async function decodeArchive(archive){
 const node=(archive.envelope||archive).data?.shotDetailsV4Compressed;
 if(!node?.payload)throw Error('Missing compressed TOURCAST payload');
 const bytes=Uint8Array.from(atob(node.payload),c=>c.charCodeAt(0));
 if(bytes[0]!==31||bytes[1]!==139)throw Error('Expected GZIP payload');
 const reader=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')).getReader();
 let size=0;const chunks=[];try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>32*1024*1024)throw Error('Decoded payload exceeds limit');chunks.push(value)}}finally{await reader.cancel()}
 const d=JSON.parse(await new Blob(chunks).text());
 if(d.id!==node.id||!d.playerId||!d.tournamentId||!Number.isInteger(d.round)||!Array.isArray(d.holes))throw Error('Invalid payload identity or structure');
 return d;
}
const positive=v=>typeof v==='number'&&Number.isFinite(v)&&v>0?v:null;
const finite=v=>typeof v==='number'&&Number.isFinite(v)?v:null;
const poly=(a,t)=>a.reduceRight((v,c)=>v*t+c,0);
export function normalize(d){
 const seen=new Set(),out=[];
 for(const h of d.holes)for(const s of h.strokes||[]){
 if(s.strokeType!=='STROKE')continue;
 const id=[d.tournamentId,d.playerId,d.round,h.holeNumber,s.strokeNumber].join(':');if(seen.has(id))throw Error('Duplicate stroke '+id);seen.add(id);
 const r=s.radarData||{}, coords=s.overview?.leftToRightCoords;
 const distance=/^([\d.]+) yds$/.exec(s.distance||'');
 // No club field was observed. Tee shots are a shot context, not verified drivers.
 const category=s.fromLocationCode==='OTB'&&h.par>3?'OTT (club unknown)':'Unclassified';
 const t=r.normalizedTrajectoryV2?.find(x=>x.valid===true);
 let path=[];if(t&&[t.yFit,t.zFit].every(a=>Array.isArray(a)&&a.length>0&&a.every(Number.isFinite))&&Array.isArray(t.timeInterval)&&t.timeInterval.length===2&&t.timeInterval.every(Number.isFinite)&&t.timeInterval[1]>t.timeInterval[0]){
 const [lo,hi]=t.timeInterval;path=Array.from({length:81},(_,i)=>{const time=lo+(hi-lo)*i/80;return [poly(t.zFit,time),poly(t.yFit,time)]});
 if(!path.every(p=>p.every(Number.isFinite)))path=[];
 }
 out.push({id,player:d.playerId,event:d.tournamentId,round:d.round,hole:h.holeNumber,category,radar:!!s.radarData,distance:distance?Number(distance[1]):null,ballSpeed:positive(r.ballSpeed),clubSpeed:positive(r.clubSpeed),smash:positive(r.smashFactor),spin:positive(r.launchSpin),apex:positive(r.apexHeight),carry:positive(t?.carry),side:finite(t?.carrySide),path,coords});
 }return out;
}
export const metrics=[['Distance (yd, source label)','distance'],['Ball speed (source units)','ballSpeed'],['Club speed (source units)','clubSpeed'],['Smash factor','smash'],['Launch spin (source units)','spin'],['Apex (source units)','apex'],['Normalized carry (source units)','carry'],['Normalized carry side (source units)','side']];
export function summarize(rows,key){const a=rows.map(x=>x[key]).filter(Number.isFinite);return {n:a.length,mean:a.length?a.reduce((s,x)=>s+x,0)/a.length:null}}
export function compare(current,baseline){
 const ids=new Set(current.map(x=>x.id));if(baseline.some(x=>ids.has(x.id)))throw Error('Baseline overlaps selected shots');
 if(new Set([...current,...baseline].map(x=>x.player)).size>1)throw Error('Player identity mismatch');
 return metrics.map(([label,key])=>{const a=summarize(current,key),b=summarize(baseline,key);return {label,a,b,delta:a.n>=5&&b.n>=5?a.mean-b.mean:null}})
}
// Shared axes across cohorts. Raw coefficient axes are deliberately not labeled height or distance.
export function drawChart(host,current,baseline,kind){
 const series=[...baseline.map(s=>({s,base:true})),...current.map(s=>({s,base:false}))];
 const points=series.flatMap(({s})=>kind==='trajectory'?s.path:Number.isFinite(s.carry)&&Number.isFinite(s.side)?[[s.side,s.carry]]:[]);
 if(!points.length){host.textContent='No eligible measurements';return}
 let xmin=0,xmax=0,ymin=0,ymax=0;for(const [x,y] of points){xmin=Math.min(xmin,x);xmax=Math.max(xmax,x);ymin=Math.min(ymin,y);ymax=Math.max(ymax,y)}
 const X=x=>45+(x-xmin)/(xmax-xmin||1)*515,Y=y=>245-(y-ymin)/(ymax-ymin||1)*220;
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 580 275');svg.setAttribute('role','img');svg.setAttribute('aria-label',kind==='trajectory'?'Normalized polynomial zFit versus yFit, raw units':'Normalized carry side versus carry, raw units');
 const add=(tag,attrs)=>{const e=document.createElementNS(svg.namespaceURI,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));svg.append(e);return e};
 add('path',{d:'M45 25V245H560',stroke:'currentColor',fill:'none'});
 for(const {s,base} of series){const color=base?'#777780':'#6c50f6';if(kind==='trajectory'&&s.path.length)add('polyline',{points:s.path.map(([x,y])=>X(x)+','+Y(y)).join(' '),fill:'none',stroke:color,'stroke-opacity':.5,'stroke-dasharray':base?'5 4':'none'});if(kind==='dispersion'&&Number.isFinite(s.carry)&&Number.isFinite(s.side))add('circle',{cx:X(s.side),cy:Y(s.carry),r:3,fill:color,'fill-opacity':.7})}
 host.replaceChildren(svg);
}
export function mountSwingWorkspace(detail){
 const controls=document.createElement('div');const status=document.createElement('p');const results=document.createElement('div');const inputs=[];
 for(const label of ['Selected period archive(s)','Frozen baseline archive(s)']){const l=document.createElement('label');l.textContent=label+' ';const f=document.createElement('input');f.type='file';f.accept='.json,application/json';f.multiple=true;l.append(f);controls.append(l);inputs.push(f)}
 const button=document.createElement('button');button.textContent='Decode and compare';button.className='gdb-btn';controls.append(button);detail.prepend(controls,status,results);
 button.onclick=async()=>{button.disabled=true;results.replaceChildren();try{
 const load=async input=>{const rows=[];for(const file of input.files){if(file.size>20*1024*1024)throw Error('Archive too large');rows.push(...normalize(await decodeArchive(JSON.parse(await file.text()))))}if(new Set(rows.map(x=>x.id)).size!==rows.length)throw Error('Duplicate archive strokes');return rows};
 const [a,b]=await Promise.all(inputs.map(load));if(!a.length)throw Error('Select a current archive');compare(a,b);
 status.textContent='Decoded '+a.length+' selected strokes and '+b.length+' baseline strokes. Club unknown; raw coefficient units unverified. Minimum 5 measurements per cohort for changes.';
 for(const category of ['OTT (club unknown)','Unclassified']){const cur=a.filter(x=>x.category===category),base=b.filter(x=>x.category===category);const title=document.createElement('h3');title.textContent=category;results.append(title);for(const kind of ['trajectory','dispersion']){const caption=document.createElement('p');caption.textContent=kind==='trajectory'?'Normalized zFit vs yFit (raw units)':'Carry side vs carry (raw units)';const chart=document.createElement('div');results.append(caption,chart);drawChart(chart,cur,base,kind)}const table=document.createElement('table');table.className='gdb-table';for(const row of [['Metric','Selected (n)','Baseline (n)','Change'],...compare(cur,base).map(x=>[x.label,...[x.a,x.b].map(v=>(v.mean===null?'—':v.mean.toFixed(2))+' ('+v.n+')'),x.delta===null?'—':x.delta.toFixed(2)])]){const tr=document.createElement('tr');for(const v of row){const td=document.createElement('td');td.textContent=v;tr.append(td)}table.append(tr)}const wrap=document.createElement('div');wrap.className='gdb-table-wrap';wrap.append(table);results.append(wrap)}
 }catch(e){status.textContent=e.message;results.replaceChildren()}finally{button.disabled=false}};
}
