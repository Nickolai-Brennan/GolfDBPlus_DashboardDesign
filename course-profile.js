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
 for(const label of ['Course attributes','Scorecard','Difficulty','Historical performance','Course similarity']){add('h2',label);add('p','Verified data connection pending.')}
 add('p',master.note);
}
