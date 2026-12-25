if('serviceWorker' in navigator){
 navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{
   const message=document.querySelector('#availability');
   if(message)message.textContent='Directory, guides and utilities available offline. External links need internet.';
 }).catch(()=>{const message=document.querySelector('#availability');if(message)message.textContent='Offline storage unavailable in this browser.'});
}
