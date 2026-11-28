'use strict';
const finished=g=>['Bitirildi','%100'].includes(g.status);
const sectionFor=g=>finished(g)?'finished':g.status==='Oynanıyor'?'playing':g.status==='Sırada'?'queue':'other';
const tokens=s=>String(s).toLowerCase().match(/[\p{L}\p{N}]+/gu)?.filter(x=>x.length>2&&!['the','edition','complete','game','deluxe','remastered','with','and'].includes(x))||[];
const archiveItemsOld=archiveItems;
archiveItems=function(){let items=archiveItemsOld();if(archiveStatus==='finished') {let old=archiveStatus;archiveStatus='all';items=archiveItemsOld().filter(finished);archiveStatus=old}if(archiveSort==='priority'){let done=S.games.filter(finished),words=new Set(done.flatMap(g=>tokens(g.name))),score=g=>tokens(g.name).filter(x=>words.has(x)).length,rank={playing:0,finished:1,queue:2,other:3};items.sort((a,b)=>rank[sectionFor(a)]-rank[sectionFor(b)]||(sectionFor(a)==='queue'&&done.length?score(b)-score(a):0)||(b.playtime||0)-(a.playtime||0)||a.name.localeCompare(b.name,'tr'))}return items};
const batchLibrary=library;
library=function(){let counts=[['all','Tümü',S.games.length],['playing','Oynanıyor',S.games.filter(g=>sectionFor(g)==='playing').length],['finished','Bitirdiklerim',S.games.filter(finished).length],['queue','Sırada',S.games.filter(g=>sectionFor(g)==='queue').length]];let html=batchLibrary().replace(/<div class="archive-summary">[\s\S]*?<\/div><div class="archive-controls">/,`<div class="archive-summary">${counts.map(([k,l,n])=>`<button data-section="${k}" class="${archiveStatus===({all:'all',playing:'Oynanıyor',finished:'finished',queue:'Sırada'}[k])?'selected-section':''}"><small>${l}</small><b>${fmt(n)}</b></button>`).join('')}</div><div class="archive-controls">`);return html};
document.addEventListener('click', event => {
  const section = event.target.closest('button')?.dataset.section;
  if (!section) return;
  event.stopImmediatePropagation();
  archiveStatus = {all:'all',playing:'Oynanıyor',finished:'finished',queue:'Sırada'}[section];
  archivePage = 1;
  render();
}, true);
