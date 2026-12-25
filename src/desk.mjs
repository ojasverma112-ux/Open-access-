import {$,saveFile,storage} from './extras.mjs?release=3.0.1';
import {count,color,convert,units} from './math.mjs?release=3.0.1';
if(storage('theme')==='dark')document.documentElement.classList.add('dark');
$('resize').onclick=async()=>{
 const file=$('file').files[0],w=$('width').valueAsNumber;
 const status=$('message');
 if(!file||file.size>15000000||!['image/png','image/jpeg','image/webp'].includes(file.type)||!Number.isInteger(w)||w<1||w>4096){
   status.textContent='Select an image up to 15 MB and a width between 1 and 4096.';return;
 }
 try{
  const bitmap=await createImageBitmap(file),canvas=document.createElement('canvas');
  const h=Math.max(1,Math.round(bitmap.height*w/bitmap.width));
  if(h>8192||w*h>16000000){bitmap.close();throw Error()}
  canvas.width=w;canvas.height=h;canvas.getContext('2d').drawImage(bitmap,0,0,w,h);bitmap.close();
  canvas.toBlob(blob=>{
    if(!blob){status.textContent='Export failed.';return}
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='resized.png';a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),3000);status.textContent=w+' × '+h+' pixels';
  });
 }catch{status.textContent='Could not resize. Try a smaller image or width.'}
};
$('note').oninput=()=>{
 $('preview').replaceChildren();
 for(const line of $('note').value.split('\n')){
  const el=document.createElement(line.startsWith('# ')?'h3':'p');
  line.replace(/^# /,'').replace(/^- /,'• ').split('**').forEach((part,i)=>{
    const span=document.createElement(i%2?'strong':'span');span.textContent=part;el.append(span);
  });$('preview').append(el);
 }
};
$('save').onclick=()=>saveFile('note.md',$('note').value);
$('text').oninput=()=>{const v=$('text').value;$('total').textContent=count(v)+' words · '+Array.from(v).length+' characters'};
$('text').oninput();
$('format').onclick=()=>{
 try{$('result').textContent=JSON.stringify(JSON.parse($('raw').value),null,2)}
 catch(e){$('result').textContent='Invalid JSON. '+e.message}
};
function calculate(){
 try{$('answer').textContent=Number(convert($('number').valueAsNumber,$('group').value,$('from').value,$('to').value).toPrecision(12))+' '+$('to').value}
 catch(e){$('answer').textContent=e.message}
}
for(const g in units)$('group').add(new Option(g));
$('group').onchange=()=>{
 for(const id of ['from','to']){
  $(id).replaceChildren();
  for(const u in units[$('group').value])$(id).add(new Option(u));
 }
 $('to').selectedIndex=1;calculate();
};
$('group').onchange();
for(const id of ['number','from','to'])$(id).oninput=calculate;
$('hex').oninput=()=>{
 try{$('codes').textContent=color($('hex').value);$('picker').value=$('hex').value}
 catch(e){$('codes').textContent=e.message}
};
$('picker').oninput=()=>{$('hex').value=$('picker').value;$('hex').oninput()};
$('hex').oninput();
let end,handle,left;
function draw(){
 const seconds=Math.ceil(left/1000);
 $('clock').textContent=seconds?Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0'):'Time for a break.';
}
function pause(){clearInterval(handle);handle=null;$('start').textContent='Start'}
function reset(){pause();left=$('minutes').valueAsNumber*60000;
 $('start').disabled=!$('minutes').value||!$('minutes').validity.valid;
 if($('start').disabled)$('clock').textContent='Enter 1–120 whole minutes.';else draw()}
$('reset').onclick=$('minutes').oninput=reset;
$('start').onclick=()=>{
 if(handle){left=Math.max(0,end-Date.now());pause();draw();return}
 if(!left)reset();
 end=Date.now()+left;$('start').textContent='Pause';
 handle=setInterval(()=>{left=Math.max(0,end-Date.now());draw();if(!left)pause()},250);
};
reset();
