export const units={Length:{m:1,cm:.01,km:1000,ft:.3048,in:.0254},Mass:{kg:1,g:.001,lb:.45359237},Time:{s:1,min:60,h:3600},Temperature:{C:1,F:1,K:1}};
export function convert(n,group,a,b){
 if(!Number.isFinite(n)||!units[group]?.[a]||!units[group][b])throw Error('Choose compatible units and a number.');
 if(group!=='Temperature')return n*units[group][a]/units[group][b];
 const c=a==='F'?(n-32)*5/9:a==='K'?n-273.15:n;
 return b==='F'?c*9/5+32:b==='K'?c+273.15:c;
}
export function color(hex){
 if(!/^#[a-f0-9]{6}$/i.test(hex))throw Error('Use # followed by six hex digits.');
 const rgb=hex.slice(1).match(/../g).map(s=>parseInt(s,16));
 const [r,g,b]=rgb.map(n=>n/255),m=Math.max(r,g,b),d=m-Math.min(r,g,b),l=m-d/2;
 const h=!d?0:m===r?(g-b)/d:m===g?(b-r)/d+2:(r-g)/d+4;
 return hex+' · rgb('+rgb.join(', ')+') · hsl('+Math.round((h*60+360)%360)%360+', '+Math.round(d?50*d/Math.min(l,1-l):0)+'%, '+Math.round(l*100)+'%)';
}
export const count=s=>s.trim()?s.trim().split(/\s+/).length:0;
