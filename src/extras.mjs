import {plans,choices} from './discovery.mjs?release=3.0.1';
export const $=id=>document.getElementById(id);
export function saveFile(name,data){
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([data],{type:'text/plain;charset=utf-8'}));
 a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
}
export function storage(key,value){
 try{
   if(value===undefined)return localStorage.getItem('oa.'+key);
   localStorage.setItem('oa.'+key,value);
 }catch{$('warning').textContent='Storage unavailable. Changes last only in this tab.'}
}
export function setup(tools){
 const dialog=$('dialog'), body=$('body');
 function show(title){
  $('title').textContent=title;body.replaceChildren();if(!dialog.open)dialog.showModal();
 }
 $('close').onclick=()=>dialog.close();
 const params=new URLSearchParams(location.search);
 const byId=id=>tools.find(t=>t.id===id);
 let selected=[...new Set((params.get('compare')||'').split(',').filter(byId))].slice(0,3);
 function sync(){
  $('compare').textContent='Compare ('+selected.length+')';
  for(const b of document.querySelectorAll('[data-compare]')){
    b.checked=selected.includes(b.dataset.compare);
    b.disabled=!b.checked&&selected.length>=3;
  }
  const u=new URL(location.href);
  if(selected.length)u.searchParams.set('compare',selected.join(','));else u.searchParams.delete('compare');
  history.replaceState(null,'',u);
 }
 function compare(){
  show('Compare tools');
  const list=selected.map(byId);
  if(!list.length){body.textContent='Tick Compare on up to three cards, then return here.';return}
  const fields=[['Tool',t=>t.name],['Best for',t=>t.description],['Platforms',t=>t.platforms.join(', ')],['Offline core tasks',t=>t.offline?'Yes':'Unconfirmed'],['Linux builds',t=>t.linuxCPU.join(', ')||'Unchecked'],['Memory',t=>t.hardwareNote||'Unchecked'],['Licence',t=>t.license||'Check project'],['Limitations',t=>t.caveat],['Reviewed',t=>t.checked],['Source',t=>t.source]];
  const table=document.createElement('table');
  for(const [name,get] of fields){
    const row=table.insertRow();const header=document.createElement('th');header.scope='row';header.textContent=name;row.append(header);
    for(const t of list){
      const cell=row.insertCell();
      if(name==='Source'){const a=document.createElement('a');a.href=get(t);a.textContent='Evidence ↗';cell.append(a)}
      else cell.textContent=get(t);
    }
    if(new Set(list.map(get)).size>1)row.className='diff';
  }
  body.append(table);
  body.insertAdjacentHTML('beforeend','<p>Shaded rows show differences. Copy the address bar to share this selection.</p><button id="export">Export comparison</button> <button id="clear">Clear selection</button>');
  $('export').onclick=()=>saveFile('comparison.txt',table.innerText);
  $('clear').onclick=()=>{selected=[];sync();dialog.close()};
 }
 $('compare').onclick=compare;
 if(selected.length)compare();
 function toggle(id){selected=selected.includes(id)?selected.filter(i=>i!==id):[...selected,id].slice(0,3);sync()}
 function profile(t){
  show(t.name);
  for(const text of [t.description,'Platforms · '+t.platforms.join(', '),t.caveat,...(t.hardwareNote?[t.hardwareNote]:[]),'Licence · '+(t.license||'Check the official project for exact terms'),'Source reviewed '+t.checked+(Date.now()-Date.parse(t.checked)>90*86400000?' · Due for review':'')]){
   const p=document.createElement('p');p.textContent=text;body.append(p);
  }
  for(const [text,href] of [['Project',t.website],['Licence record',t.licenseSource],...(t.officialDownload?[['Downloads',t.officialDownload]]:[]),['Evidence',t.source],['Report a problem','https://github.com/ojasverma112-ux/Open-access-/issues/new?title='+encodeURIComponent('Listing correction — '+t.name)]]){
    const a=document.createElement('a');a.textContent=text+' ↗ ';a.href=href;body.append(a)
  }
 }
 if(byId(params.get('tool')))profile(byId(params.get('tool')));
 dialog.onclose=()=>{const u=new URL(location.href);u.searchParams.delete('tool');history.replaceState(null,'',u)};
 $('kit').onclick=()=>{
  show('Build your toolkit');
  body.innerHTML='<label>Goal <select id="goal"></select></label> <label>Computer <select id="os"></select></label><label>Prefer <select id="pref"><option value="">Featured</option><option value="beginner">Beginner picks</option><option value="offline">Offline apps</option></select></label><div id="picks"></div><button id="keep">Save toolkit</button> <button id="download">Download checklist</button><p id="feedback" role="status"></p>';
  for(const g of Object.keys(plans))$('goal').add(new Option(g));
  for(const os of ['Windows','macOS','Linux'])$('os').add(new Option(os));
  function generate(){
   const key='kit.'+$('goal').value+'.'+$('os').value;
   const prior=(storage(key)||'').split(',');
   $('picks').replaceChildren();$('feedback').textContent='';
   for(const [reason,items] of choices(tools,$('goal').value,$('os').value,$('pref').value)){
    const row=document.createElement('section'),sel=document.createElement('select'),note=document.createElement('p');
    row.append(reason+' ',sel,note);sel.setAttribute('aria-label',reason);
    for(const t of items)sel.add(new Option(t.name,t.id,false,!$('pref').value&&prior.includes(t.id)));
    sel.onchange=()=>{const t=byId(sel.value);note.textContent=($('pref').value&&!t[$('pref').value]?'Preference unconfirmed. ':'')+t.description+' '+t.caveat;$('feedback').textContent=''};
    sel.onchange();$('picks').append(row)
   }
   const picks=()=>Array.from($('picks').querySelectorAll('select'),s=>s.value);
   $('keep').onclick=()=>{const value=picks().join(',');storage(key,value);$('feedback').textContent=storage(key)===value?'Saved for this goal and computer.':'Could not save. Download a copy.'};
   $('download').onclick=()=>saveFile('toolkit.txt',picks().map(id=>'[ ] '+byId(id).name+' '+byId(id).website).join('\n'));
  }
  $('pref').onchange=$('goal').onchange=$('os').onchange=generate;generate();
 };
 $('theme').onclick=()=>{document.documentElement.classList.toggle('dark');storage('theme',document.documentElement.className)};
 document.documentElement.className=storage('theme')==='dark'?'dark':'';
 return {sync,toggle,profile};
}
