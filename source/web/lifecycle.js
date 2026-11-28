'use strict';
// Close the local server when the app window is closed; reload cancels the pending close.
const windowSignal = path => fetch('/api/'+path,{method:'POST',headers:{'X-Completionist':'1','Content-Type':'application/json'},body:'{}',keepalive:true}).catch(()=>{});
windowSignal('windowOpen');
window.addEventListener('pageshow',()=>windowSignal('windowOpen'));
window.addEventListener('pagehide',()=>windowSignal('windowClose'));
// Exit stays usable. Finish queued writes before exit.
document.addEventListener('click',e=>{if(e.target.closest('button')?.id!=='quit')return;e.preventDefault();e.stopImmediatePropagation();let b=e.target.closest('button');b.disabled=true;b.textContent='Kapatılıyor…';(async()=>{try{await persist;await api('quit',{});window.close()}catch(err){b.disabled=false;b.textContent='⏻ Çıkış';toast(err.message)}})()},true);
