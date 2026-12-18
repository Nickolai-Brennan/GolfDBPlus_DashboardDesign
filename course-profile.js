import master from './course-data/master.json';
const root=document.querySelector('#course-content');
const params=new URLSearchParams(location.search);
const id=params.get('course_id');
const course=master.records.find(r=>r.course_id===id);
function add(tag,value){const node=document.createElement(tag);node.textContent=value;root.append(node);return node}
root.replaceChildren();
if(!course){add('h1','Course not found');add('p','Select a valid course from the directory.')}
else{
 document.title=course.name+' | GolfDB+';
 add('h1',course.name);add('p','PGA TOUR source ID: '+course.course_id);
 add('p','2025 setup records: '+course.setup_count);
 add('h2','Recorded tournament references');const list=add('ul','');for(const name of course.event_names){const li=document.createElement('li');li.textContent=name;list.append(li)}
 add('h2','Hole explorer');const nav=add('nav','');for(let i=1;i<=18;i++){const a=document.createElement('a');a.href='?course_id='+encodeURIComponent(id)+'&hole='+i;a.textContent='Hole '+i; a.style.marginRight='12px';nav.append(a)}
 const hole=Number(params.get('hole'));if(Number.isInteger(hole)&&hole>=1&&hole<=18){add('h3','Hole '+hole);const a=add('a',params.get('view')==='green'?'Hole view':'Green view');a.href='?course_id='+encodeURIComponent(id)+'&hole='+hole+(params.get('view')==='green'?'':'&view=green');add('p','Hole geometry and measurements not yet connected.')}
 add('p',course.identity_status||'Identity unresolved');
 add('h2','Tournament scorecards — 2025');
 const select=add('select','');select.setAttribute('aria-label','Tournament and round');
 const keys=[...new Set((course.scorecards||[]).map(r=>r.event+' / Round '+r.round))];
 for(const key of keys){const o=document.createElement('option');o.value=key;o.textContent=key;select.append(o)}
 const table=add('table','');table.className='gdb-table';
 function renderScorecard(){table.replaceChildren();const rows=(course.scorecards||[]).filter(r=>r.event+' / Round '+r.round===select.value&&(!(hole>=1&&hole<=18)||r.hole===hole)).sort((a,b)=>a.hole-b.hole);for(const values of [['Hole','Par','Yardage'],...rows.map(r=>[r.hole,r.par,r.yards])]){const tr=document.createElement('tr');for(const v of values){const td=document.createElement('td');td.textContent=v;tr.append(td)}table.append(tr)}}
 select.addEventListener('change',renderScorecard);renderScorecard();
 add('h2','Historical performance — source values');
 if(!course.performance?.length)add('p','No exact-name performance match.');
 else {const t=add('table','');t.className='gdb-table';for(const values of [['Season','Par','Yards','GIR (source)','Driving distance','SG PUTT','SG ARG','SG APP','SG OTT'],...course.performance.map(r=>[r.season,r.par,r.yards,r.gir,r.driving_distance,r.sg_putt,r.sg_arg,r.sg_app,r.sg_ott])]){const tr=document.createElement('tr');for(const v of values){const td=document.createElement('td');td.textContent=v??'—';tr.append(td)}t.append(tr)}add('p','Exact-name workbook matches; units and adjustment definitions await validation.')}
 for(const label of ['Course attributes','Difficulty','Course similarity']){add('h2',label);add('p','Verified data connection pending.')}
 add('p',master.note);
}
