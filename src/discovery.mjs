const words = s => s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim().split(/ +/);
const synonyms = {movies:'video',movie:'video',videos:'video',pictures:'photo',photos:'photo',picture:'photo',sound:'audio',mac:'macos',programming:'coding',revision:'flashcards',revise:'flashcards',editors:'edit',editing:'edit'};
function near(a,b){
  if(a.length<5 || Math.abs(a.length-b.length)>1) return false;
  let i=0,j=0,d=0;
  while(i<a.length && j<b.length){
    if(a[i]===b[j]){i++;j++;continue}
    if(++d>1) return false;
    if(a.length>=b.length)i++;
    if(a.length<=b.length)j++;
  }
  return d+a.length-i+b.length-j<=1;
}
export function discover(data,s){
  const q=words(s.query).filter(w=>w&&!['a','an','for','the','on','to','free','alternative','alternatives','software','app','my','i','want'].includes(w));
  const result=[];
  for(const t of data){
    if(s.category!=='All'&&t.category!==s.category || s.platform!=='All'&&!t.platforms.includes(s.platform) ||
       s.savedOnly&&!s.saved.includes(t.id) || s.offline&&!t.offline || s.beginner&&!t.beginner)continue;
    const tokens=words([t.name,...t.alternatives,...t.tasks,t.category,t.description,...t.platforms].join(' '));
    let score=0;
    for(const w of q){
      const k=synonyms[w]||w;
      const points=words(t.name).includes(w)?12:tokens.includes(w)?7:tokens.some(v=>v.startsWith(k)||synonyms[v]===k)?4:tokens.some(v=>near(w,v))?1:0;
      if(!points){score=-1;break}
      score+=points;
    }
    if(score>=0)result.push({t,score});
  }
  return result.sort((a,b)=>s.sort==='az'?a.t.name.localeCompare(b.t.name):b.score-a.score).map(x=>x.t);
}
export const plans={
 Student:[['Write reports','libreoffice','calligra'],['Review vocabulary','anki','kwordquiz','parley'],['Organize notes','joplin','marknote']],
 Creator:[['Edit video','shotcut','kdenlive'],['Prepare audio','audacity','kwave'],['Make thumbnails','gimp','krita']],
 Developer:[['Edit code','vscodium','kate','kdevelop'],['Practice Python','thonny'],['Plan projects','joplin','marknote']],
 Designer:[['Illustrate','krita','inkscape'],['Edit photos','gimp','showfoto'],['Model in 3D','blender','freecad']]
};
export function choices(data,goal,os){
 return (plans[goal]||[]).map(([reason,...ids])=>[reason,ids.map(id=>data.find(t=>t.id===id)).filter(t=>t?.platforms.includes(os))]);
}
