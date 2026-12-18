import dependencies from './resources-data/model-dependencies.json';
import index from './resources-data/search-index.json';
const root=document.getElementById('dependencies'),titles=new Map(index.map(e=>[e.id,e.title]));
for(const [model,ids] of Object.entries(dependencies)){const section=document.createElement('section');section.id=model;const h=document.createElement('h2');h.textContent=model;section.append(h);const ul=document.createElement('ul');for(const id of ids){const li=document.createElement('li'),a=document.createElement('a');a.href='./resources.html#'+id;a.textContent=id+' — '+titles.get(id);li.append(a);ul.append(li)}section.append(ul);root.append(section)}document.getElementById(location.hash.slice(1))?.scrollIntoView();
