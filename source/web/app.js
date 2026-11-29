'use strict';

const copy = {
  skip:['İçeriğe geç','Skip to content'],library:['Kütüphane','Library'],route:['Oyun rotası','Game route'],
  suggestions:['Öneriler','Recommendations'],support:['Geliştiriciyi destekle','Support the developer'],
  exit:['Uygulamayı kapat','Quit app'],account:['RA hesabı','RA account'],username:['Kullanıcı adı','Username'],
  apiKey:['Web API anahtarı','Web API key'],sessionKey:['Hesap bu Windows kullanıcısı için şifrelenerek kaydedilir.','Your account is saved using encryption for this Windows user.'],
  keyLink:['RetroAchievements ayarlarını aç','Open RetroAchievements settings'],cancel:['Vazgeç','Cancel'],
  connect:['Bağlan','Connect'],story:['Hikâye','Story'],hundred:['Oyun içi %100','In-game 100%'],
  achievements:['Başarımlar','Achievements'],storyRoute:['Hikâye rotası','Story route'],
  last:['Son bitirdiğim görev','Last mission completed'],newGame:['Henüz görev bitirmedim','No missions completed'],
  next:['Sıradaki ana görev','Next story mission'],locked:['Sonraki görev','Upcoming mission'],
  optional:['İsteğe bağlı','Optional'],done:['Tamamlandı','Completed'],guide:['Başarım rehberi','Achievement guide'],
  when:['Ne zaman?','When?'],start:['Başlangıç','Starting point'],method:['En kolay yöntem','Easiest method'],
  retry:['Tekrar deneme','Retry'],guideLink:['RetroAchievements’ta aç','Open on RetroAchievements'],
  mark:['Çevrimdışı işaretle','Mark offline'],unmark:['Çevrimdışı işareti kaldır','Clear offline mark'],
  nextHint:['Oyundaki görev işaretini takip et. İstersen yola çıkmadan önce sağlık ve zırh al.','Follow the mission marker. You can stock up on health and armor before heading out.'],
  suggestedRoute:['Önerilen sıra. Paralel açık görevleri oynadıysan bunları listeden ayrıca işaretleyebilirsin.','Suggested order. If you finished parallel missions, mark them individually below.'],
  allMissions:['Görevleri tek tek işaretle','Mark missions individually'],checklist:['%100 kontrol listesi','100% checklist'],
  groups:['kategori','categories'],allGuides:['Tüm başarımları ara','Search all achievements'],search:['Başarım adı','Achievement title'],
  missable:['Sıradaki görevde kaçırılabilir','Missable in the next mission'],
  guideMissing:['Bu kayıt için ayrıntılı yöntem henüz yazılmadı. Açılma koşulunu resmi bağlantıda kontrol et.','A detailed method is pending for this entry. Check the requirement on its official page.'],
  offlineTag:['Çevrimdışı rehber','Offline guide'],raUnlocked:['RA’da açıldı','Unlocked on RA'],
  openRoute:['PS2 rotasını aç','Open PS2 route'],openGame:['Başarımları aç','Open achievements'],
  noRecent:['Son oynadığın oyunlar burada görünür. Başlamak için RA hesabını bağla.','Connect your RA account to see recent games here.'],
  noHistory:['Bu hesapta henüz öneri üretmeye yetecek RetroAchievements geçmişi yok.','This account does not yet have enough RetroAchievements history for recommendations.'],
  refresh:['Yeni öneriler getir','Get new recommendations'],loading:['Yükleniyor…','Loading…'],
  similar:['Oynadığın oyunlarla isim veya seri benzerliği','Shares title or series terms with your recent games'],
  sameConsole:['Son oynadığın oyunla aynı konsol','On the console you played most recently'],
  shortSet:['Daha az başarımlı set','A set with fewer achievements'],
  discovery:['Geçmişine göre farklı bir seçenek','A different pick based on your recent games'],
  progressMissing:['İlerlemeni görmek için RA hesabını bağla.','Connect your RA account to see your progress.'],
  failed:['RetroAchievements isteği başarısız oldu','RetroAchievements request failed'],
  noSave:['Yerel ilerleme kaydedilemedi.','Local progress could not be saved.'],
  noRead:['Yerel ilerleme dosyası okunamadı.','Local progress could not be loaded.'],
  closed:['Completionist kapatıldı. Bu pencereyi kapatabilirsin.','Completionist closed. You can close this window.'],
  empty:['Eşleşen başarım yok.','No matching achievements.'],
  completeNext:['Tamamladım','Mark complete'],allConsoles:['Tüm konsollar','All systems'],
  console:['Konsol','System'],gameSearch:['Oyun ara','Find a game'],noResults:['Bu filtreyle oyun bulunamadı.','No games match these filters.'],
  noSet:['Başarım seti yok','No achievement set'],setsOnly:['Başarımı olanlar','Games with achievements'],
  routeList:['İlerleme adımları','Progress milestones'],target:['Sıradaki başarım','Next achievement'],
  targetInfo:['Açılma koşulu','Unlock requirement'],raOrder:['RetroAchievements ilerleme sırasından öneri','Suggested from RetroAchievements progression order'],
  otherGoals:['Diğer hedefler','Other objectives'],possibleMissables:['Kaçırılabilir başarımlar','Missable achievements'],
  lookOut:['Göreve girmeden önce koşulunu oku ve ayrı bir kayıt al.','Check the requirement and keep a separate save before starting.'],
  noSetInfo:['Bu kayıt için RetroAchievements henüz bir başarım seti göstermiyor.','RetroAchievements has no achievement set for this entry yet.'],
  step:['Bölüm rotası','Chapter route'],nextChapter:['Sıradaki bölüm','Next chapter'],
  guideNotes:['Rehber notu','Guide note'],more:['Daha fazla oyun göster','Show more games'],
  showGuide:['Rehberi aç','Open guide'],historyLoaded:['Kütüphane güncellendi.','Library updated.'],
  libraryLoadFailed:['Eski oyunlar yüklenemedi. Tekrar dene.','Older games could not be loaded. Try again.'],
  reloadLibrary:['Tekrar dene','Try again'],
  forgetAccount:['Hesabı unut','Forget account'],accountSaveFailed:['Hesap bu oturumda bağlı. Windows hesabı kalıcı olarak kaydedemedi.','Connected for this session. Windows could not securely save the account.'],
  accountRestoreFailed:['Kayıtlı RA hesabına bağlanılamadı. Bağlantıyı kontrol et veya RA hesabından yeniden bağlan.','Could not connect to the saved RA account. Check your connection or reconnect through RA account.'],
  lightTheme:['Açık tema','Light theme'],darkTheme:['Koyu tema','Dark theme'],
  offline:['elle','manual'],softcore:['Softcore','Softcore'],hardcore:['Hardcore','Hardcore'],
};

const $ = selector => document.querySelector(selector);
const ui = {lang:'tr',theme:'dark', last:0, storyDone:{}, checks:{}, manual:{},chapters:{},routeGame:null};
const session = {credentials:null, profile:null, recent:[], played:null, history:[], historyTask:null, historyError:false, progress:null, catalogs:new Map(), picks:[], busy:false};
const catalogById = new Map(vcsCatalog.map(row => [row[0], row]));
let page = 'library';
let selected = 'story';
let search = '';
let activeGame = null;
let saveQueue = Promise.resolve();
let noticeTimer;

function L(tr, en) { return ui.lang === 'en' ? en : tr; }
function t(key) { return L(...copy[key]); }
function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
function notice(message) {
  const output = $('#notice');
  output.textContent = message;
  output.hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { output.hidden = true; }, 5500);
}
function saveState() {
  const payload = JSON.stringify(ui);
  saveQueue = saveQueue.then(async () => {
    const res = await fetch('/api/state',{method:'PUT',body:payload,headers:{'Content-Type':'application/json'}});
    if (!res.ok) throw Error();
  }).catch(() => notice(t('noSave')));
}
function unlocked(id) {
  const item = session.progress?.Achievements?.[id];
  return Boolean(item?.DateEarned || item?.DateEarnedHardcore || ui.manual[id]);
}
function completeMission(i) {
  return i < ui.last || Boolean(ui.storyDone[i]);
}
function nextIndex() { return missions.findIndex((_,i)=>!completeMission(i)); }
function nextLabel() { return missions[nextIndex()] || t('done'); }

function render() {
  document.documentElement.lang = ui.lang;
  document.documentElement.dataset.theme = ui.theme;
  document.querySelectorAll('[data-text]').forEach(node => { node.textContent = t(node.dataset.text); });
  document.querySelectorAll('[data-page]').forEach(button => {
    if (button.dataset.page === (page==='game'?'route':page)) button.setAttribute('aria-current','page');
    else button.removeAttribute('aria-current');
  });
  for (const lang of ['tr','en']) $('#' + lang).setAttribute('aria-pressed',String(ui.lang===lang));
  $('#theme').textContent=t(ui.theme==='light'?'darkTheme':'lightTheme');
  $('#current-view').textContent=t(page==='game'?'route':page);
  renderAccount();
  if (page === 'route') renderRoute();
  else if (page === 'library') renderLibrary();
  else if (page === 'suggestions') renderSuggestions();
  else renderGame();
}

function renderAccount() {
  const account = $('#account');
  const profile = session.profile;
  const user = profile?.User || session.credentials?.user;
  if (!user) { account.textContent=t('account'); return; }
  const avatarPath = profile?.UserPic;
  const avatar = typeof avatarPath==='string' && /^\/UserPic\/[a-z0-9_.-]+$/i.test(avatarPath)
    ? 'https://media.retroachievements.org'+avatarPath : '';
  const points = value => value!=null && Number.isFinite(Number(value)) && Number(value)>=0
    ? Number(value).toLocaleString(ui.lang==='tr'?'tr-TR':'en-US') : '—';
  account.innerHTML = `<span class="account-avatar">${avatar?`<img src="${esc(avatar)}" alt="">`:''}<span aria-hidden="true">${esc(user.slice(0,1).toUpperCase())}</span></span>
    <span class="account-copy"><strong>${esc(user)}</strong><small>Hardcore <b>${points(profile?.TotalPoints)}</b> <span aria-hidden="true">·</span> Softcore <b>${points(profile?.TotalSoftcorePoints)}</b></small></span>`;
  account.querySelector('img')?.addEventListener('error',event=>event.currentTarget.remove(),{once:true});
}
function metric(label, count, maximum, note='') {
  return `<div class="metric"><div class="metric-row"><span>${esc(label)}</span><strong>${maximum ? `${count} <small>/ ${maximum}</small>` : '—'}</strong></div>${note?`<small class="metric-note">${esc(note)}</small>`: ''}<progress aria-label="${esc(label)}" value="${count}" max="${maximum || 1}"></progress></div>`;
}
function preserveView(update) {
  const open = [...document.querySelectorAll('details[id][open]')].map(node=>node.id);
  const focused = document.activeElement;
  update();
  for (const id of open) { const detail = document.getElementById(id); if (detail) detail.open = true; }
  if (focused?.id && !document.contains(focused)) document.getElementById(focused.id)?.focus({preventScroll:true});
}
function renderRoute() {
  const count = missions.filter((_,i)=>completeMission(i)).length;
  const next = nextIndex();
  const available = sideGuides.filter(item=>count>=item.after && completeMission(item.after-1) && !unlocked(item.id));
  const warnings = warningFor(missions[next],unlocked);
  const lastComplete = missions.findLastIndex((_,i)=>i<next && completeMission(i));
  const ra = session.progress;
  const official = Math.max(positiveCount(ra?.NumAwardedToUser),positiveCount(ra?.NumAwardedToUserHardcore));
  const total = ra?.NumAchievements || vcsCatalog.length;
  const journalDone = checklist.filter(([id]) => id==='all-story' ? count===missions.length : ui.checks[id]).length;
  preserveView(() => {
    const metrics = metric(t('story'),count,missions.length) + metric(t('hundred'),journalDone,checklist.length,t('groups')) +
      metric(t('achievements'),ra ? official : vcsCatalog.filter(([id])=>unlocked(id)).length,total,ra ? `HC ${ra.NumAwardedToUserHardcore ?? 0}` : t('offline'));
    $('#content').innerHTML = `${heroMarkup('Vice City Stories','PlayStation 2 · RetroAchievements','/coast.jpg',metrics)}
    <div class="route-layout"><section class="center">
    <div class="section-title"><h2>${t('storyRoute')}</h2><label for="mission">${t('last')}<select id="mission">
    <option value="0">${t('newGame')}</option>${missions.map((name,i)=>`<option value="${i+1}" ${i+1===ui.last?'selected':''}>${esc(name)}</option>`).join('')}</select></label></div>
    ${lastComplete>=0?`<div class="mission-row done-row"><span aria-hidden="true">✓</span><strong>${esc(missions[lastComplete])}</strong><small>${t('done')}</small></div>`:''}
    ${next<0 ? `<p class="next-card">${t('done')}</p>` : `<article class="next-card">
    <button type="button" class="next-copy" data-guide="story"><small>${t('next')}</small><strong>${esc(nextLabel())}</strong></button>
    <button type="button" class="primary" data-complete-mission="${next}">${t('completeNext')}</button></article>`}
    ${warnings.length ? `<section class="warning"><h3>${t('missable')}</h3><p>${t('lookOut')}</p><div class="cards">${warnings.map(row=>guideButton(row[0],row[1])).join('')}</div></section>` : ''}
    ${next>=0&&next<missions.length-1?`<div class="mission-row pending-row"><span aria-hidden="true">○</span><span>${t('locked')}</span></div>`:''}
    ${available.length ? `<section class="group"><h3>${t('optional')}</h3><div class="cards">${available.map(item=>guideButton(item.id,L(...item.name))).join('')}</div></section>` : ''}
    <p class="content-note">${t('suggestedRoute')}</p>
    </section><aside class="guide" id="guide" aria-labelledby="guide-heading"></aside><section class="route-tools">
    <details id="story-list"><summary>${t('allMissions')}</summary>${missions.map((name,i)=>`<label><input type="checkbox" data-story="${i}" ${completeMission(i)?'checked':''} ${i<ui.last?'disabled':''}> ${esc(name)}</label>`).join('')}</details>
    <details id="check-list"><summary>${t('checklist')}</summary>${checklist.map(([id,tr,en])=>`<label><input type="checkbox" data-check="${id}" ${(id==='all-story'?count===missions.length:ui.checks[id])?'checked':''} ${id==='all-story'?'disabled':''}> ${L(tr,en)}</label>`).join('')}<a href="${vcsChecklist}" target="_blank" rel="noopener">${t('checklist')} ↗</a></details>
    <details id="guide-list"><summary>${t('allGuides')}</summary>
    <label for="guide-search">${t('search')}</label><input type="search" id="guide-search" value="${esc(search)}"><div id="guide-results" class="achievement-list"></div></details>
    </section></div>`;
    showGuide();
    showGuideList();
  });
}
function guideButton(id,title) {
  return `<button type="button" class="card" data-guide="${id}"><strong>${esc(title)}</strong></button>`;
}
function showGuideList() {
  const items = vcsCatalog.filter(([,title])=>title.toLowerCase().includes(search.toLowerCase()));
  $('#guide-results').innerHTML = items.map(([id,title])=>guideButton(id,`${unlocked(id) ? '✓ ' : ''}${title}`)).join('') || esc(t('empty'));
}
function officialLink(id, label=t('guideLink'), path='achievement') {
  return `<a class="button" href="https://retroachievements.org/${path}/${Number(id)}" target="_blank" rel="noopener">${esc(label)} ↗</a>`;
}
function showGuide() {
  const row = catalogById.get(Number(selected));
  const side = sideGuides.find(item=>item.id===Number(selected));
  const online = row && session.progress?.Achievements?.[row[0]];
  const details = [];
  if (!row || side?.when) details.push([t('when'),row ? L(...side.when) : t('next')]);
  if (side?.start) details.push([t('start'),L(...side.start)]);
  if (row && online?.Description) details.push([t('achievements'),online.Description]);
  details.push([t('method'), side?.method ? L(...side.method) : row ? vcsMethod(row) || t('guideMissing') : t('nextHint')]);
  if (side?.retry) details.push([t('retry'),L(...side.retry)]);
  $('#guide').innerHTML = `<h2 id="guide-heading" tabindex="-1">${t('guide')}</h2>
    <p class="tag">${online?.DateEarned || online?.DateEarnedHardcore ? t('raUnlocked') : t('offlineTag')}</p>
    <h3>${esc(side ? L(...side.name) : row?.[1] || nextLabel())}</h3>
    <dl>${details.map(([label,body])=>`<dt>${esc(label)}</dt><dd>${esc(body)}</dd>`).join('')}</dl>
    ${row ? `<div class="actions">${officialLink(row[0])}<button type="button" data-mark="${row[0]}">${t(ui.manual[row[0]]?'unmark':'mark')}</button></div>` : ''}`;
}
async function ra(action,id=0,offset=0,credentials=session.credentials) {
  const response = await fetch('/api/ra',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({...credentials,action,id,offset})});
  if (!response.ok) throw new Error(`${t('failed')} (HTTP ${response.status})`);
  const data = await response.json();
  if (!data || data.Success===false || data.Error) throw new Error(t('failed'));
  return data;
}
function loadPlayed() {
  if (session.played) return Promise.resolve(session.played);
  if (session.historyTask) return session.historyTask;
  const credentials = session.credentials;
  const seen = new Set(session.recent.map(game=>game.id));
  const history = [];
  session.historyError = false;
  session.historyTask = (async () => {
    let offset = 0;
    do {
      const data = await ra('history',0,offset,credentials);
      if (!Array.isArray(data.Results)) throw new Error(t('failed'));
      if (session.credentials!==credentials) throw new Error(t('failed'));
      if (!data.Results.length) break;
      for (const record of data.Results) {
        const game = libraryGame(record);
        if (!game.id) continue;
        history.push(game);
        seen.add(game.id);
      }
      offset += data.Results.length;
      session.history = history.slice();
      if (offset>=Number(data.Total) || offset>=100000) break;
      await new Promise(resolve=>setTimeout(resolve,300));
    } while (true);
    session.played = seen;
    return seen;
  })().catch(error=>{
    if (session.credentials===credentials) session.historyError = true;
    throw error;
  }).finally(()=>{
    if (session.credentials!==credentials) return;
    session.historyTask = null;
    if (page==='library') preserveView(renderLibrary);
  });
  return session.historyTask;
}
function refreshLibrary() {
  if (!session.credentials || session.played || session.historyTask) return;
  void loadPlayed().catch(()=>notice(t('libraryLoadFailed')));
}

async function suggest() {
  if (!session.credentials || session.busy) return;
  if (!session.recent.length) { notice(t('noHistory')); return; }
  session.busy = true;
  if (page==='suggestions') render();
  try {
    const seen = await loadPlayed();
    const consoles = new Map(session.recent.filter(game=>game.consoleId>0).map(game=>[game.consoleId,game.consoleName]));
    const catalogs = [];
    for (const [consoleId,consoleName] of [...consoles].slice(0,3)) {
      if (!session.catalogs.has(consoleId)) {
        const games = await ra('catalog',consoleId);
        if (!Array.isArray(games)) throw new Error(t('failed'));
        session.catalogs.set(consoleId,games);
      }
      catalogs.push({consoleId,consoleName,games:session.catalogs.get(consoleId)});
    }
    session.picks = pickRecommendations(catalogs,session.recent,seen,new Set(session.picks.map(game=>game.id)));
    if (!session.picks.length) notice(t('noHistory'));
  } catch (error) {
    notice(error.message);
  } finally {
    session.busy = false;
    if (page==='suggestions') render();
  }
}
async function openGame(id,{force=false}={}) {
  if (!Number.isSafeInteger(id) || id<=0) return;
  if (ui.routeGame!==id) { ui.routeGame=id; saveState(); }
  if (id===2762) { page='route'; render(); return; }
  if (!force && activeGame?.id===id && (activeGame.game || activeGame.loading)) {
    page='game';
    render();
    return;
  }
  const entry = {id,summary:knownGames().find(game=>game.id===id) || {id,title:''}, selected:null, search:''};
  activeGame = entry;
  page = 'game';
  render();
  if (!session.credentials) return;
  entry.loading=true;
  try { entry.game = await ra('progress',id); }
  catch (error) { entry.error = error.message; }
  finally { entry.loading=false; }
  if (page==='game' && entry===activeGame) render();
}
function navigate(target) {
  if (target==='route' && ui.routeGame) { void openGame(ui.routeGame); return; }
  page = target==='route' ? 'library' : target;
  render();
  if (page==='suggestions' && session.credentials && !session.picks.length) void suggest();
  if (page==='library') refreshLibrary();
}

document.addEventListener('click', async event => {
  const button = event.target.closest('button');
  if (!button) return;
  const {page:target,guide,mark,game,completeMission:complete,achievement,chapter} = button.dataset;
  if (target) navigate(target);
  else if (guide) {
    selected = guide;
    showGuide();
    $('#guide-heading')?.focus();
  } else if (mark) {
    if (ui.manual[mark]) delete ui.manual[mark]; else ui.manual[mark]=true;
    saveState();
    renderRoute();
    $('#guide-heading')?.focus();
  } else if (complete!==undefined) {
    ui.storyDone[complete]=true;
    while (ui.last<missions.length && ui.storyDone[ui.last]) ui.last++;
    selected='story';
    saveState();
    renderRoute();
    document.querySelector('.next-copy')?.focus();
  } else if (achievement) {
    activeGame.selected=Number(achievement);
    showGameGuide();
    document.getElementById('guide-heading')?.focus();
  } else if (chapter!==undefined) {
    ui.chapters[activeGame.id]=Number(chapter)+1;
    saveState();
    preserveView(renderGame);
  } else if (game) void openGame(Number(game));
  else if (button.id==='library-more') {library.limit+=36; preserveView(renderLibrary);}
  else if (button.id==='library-retry') {refreshLibrary(); renderLibrary();}
  else if (button.id==='game-retry') void openGame(activeGame.id,{force:true});
  else if (button.id==='tr' || button.id==='en') { ui.lang=button.id; saveState(); render(); }
  else if (button.id==='theme') {
    ui.theme=ui.theme==='light'?'dark':'light';
    saveState();
    preserveView(render);
  }
  else if (button.id==='account') {
    if (session.busy) return;
    $('#connection-error').hidden=true;
    $('#forget-account').hidden=!session.credentials;
    $('#connect [name="username"]').value=session.credentials?.user || '';
    $('#credentials').showModal();
  } else if (button.id==='forget-account') {
    void disconnectAccount();
  } else if (button.id==='cancel') $('#credentials').close();
  else if (button.id==='refresh') void suggest();
  else if (button.id==='exit') {
    await saveQueue;
    const response = await fetch('/api/quit',{method:'POST'}).catch(()=>null);
    if (response?.ok) notice(t('closed'));
  }
});
$('.brand').addEventListener('click', event => { event.preventDefault(); navigate('library'); });
$('#content').addEventListener('input',event => {
  if (event.target.id==='guide-search') { search=event.target.value; showGuideList(); }
  if (event.target.id==='library-query') { library.query=event.target.value; library.limit=36; renderLibraryCards(); }
  if (event.target.id==='achievement-search') { activeGame.search=event.target.value; renderGameList(); }
});
$('#content').addEventListener('change',event => {
  const node = event.target;
  if (node.id==='console-filter' || node.id==='library-with-sets') {
    library.system=$('#console-filter').value;
    library.sets=$('#library-with-sets').checked;
    library.limit=36;
    renderLibraryCards();
    return;
  }
  if (node.id==='chapter-select') {
    ui.chapters[activeGame.id]=Number(node.value);
    saveState();
    preserveView(renderGame);
    return;
  }
  if (node.id==='mission') { ui.last=Number(node.value); selected='story'; }
  else if ('story' in node.dataset) {
    if (node.checked) ui.storyDone[node.dataset.story]=true; else delete ui.storyDone[node.dataset.story];
  } else if (node.dataset.check) ui.checks[node.dataset.check]=node.checked;
  else return;
  saveState();
  renderRoute();
});
$('#credentials').addEventListener('close',()=> { $('#connect [name="apiKey"]').value=''; });
$('#connect').addEventListener('submit',async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const submit = form.querySelector('button[type="submit"]');
  if (submit.disabled) return;
  submit.disabled = true;
  $('#cancel').disabled = true;
  const keyInput = form.elements.apiKey;
  const credentials = {user:form.elements.username.value.trim(),key:keyInput.value.trim()};
  keyInput.value='';
  try {
    const data = await ra('recent',0,0,credentials);
    if (!Array.isArray(data)) throw new Error(t('failed'));
    let remembered = credentials;
    try {
      const response = await fetch('/api/account',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(credentials)});
      if (!response.ok) throw new Error();
      remembered = {user:credentials.user};
    } catch {
      notice(t('accountSaveFailed'));
    }
    if ($('#credentials').open) $('#credentials').close();
    activateAccount(remembered,data);
  } catch (error) {
    const output = $('#connection-error');
    output.hidden = false;
    output.textContent = error.message;
  } finally {
    submit.disabled = false;
    $('#cancel').disabled = false;
  }
});
$('#credentials').addEventListener('cancel',event=>{
  if ($('#connect button[type="submit"]').disabled) event.preventDefault();
});

function activateAccount(credentials,recent) {
  activeGame=null;
  Object.assign(session,{credentials,profile:null,recent:recent.map(libraryGame).filter(game=>game.id),
    played:null,history:[],historyTask:null,historyError:false,progress:null,picks:[]});
  if (page==='game' && ui.routeGame) void openGame(ui.routeGame,{force:true});
  else render();
  void ra('profile',0,0,credentials).then(profile=>{
    if (session.credentials!==credentials) return;
    session.profile=profile;
    renderAccount();
  }).catch(()=>{});
  void ra('progress',2762,0,credentials).then(progress=>{
    if (session.credentials!==credentials) return;
    session.progress=progress;
    if (page==='route') preserveView(renderRoute);
  }).catch(error=>{
    if (session.credentials===credentials && page==='route') notice(error.message);
  });
  if (page==='suggestions') void suggest();
  if (page==='library') refreshLibrary();
}
async function disconnectAccount() {
  const button = $('#forget-account');
  button.disabled=true;
  try {
    const response=await fetch('/api/account',{method:'DELETE'});
    if (!response.ok) throw new Error(t('accountSaveFailed'));
    $('#credentials').close();
    activeGame=null;
    Object.assign(session,{credentials:null,profile:null,recent:[],played:null,history:[],historyTask:null,
      historyError:false,progress:null,picks:[]});
    navigate('library');
  } catch (error) {
    $('#connection-error').textContent=error.message;
    $('#connection-error').hidden=false;
  } finally {
    button.disabled=false;
  }
}
async function restoreAccount() {
  try {
    const response=await fetch('/api/account');
    if (response.status===204) return;
    if (!response.ok) throw new Error();
    const {user}=await response.json();
    if (!user) return;
    const credentials={user};
    const recent=await ra('recent',0,0,credentials);
    if (!Array.isArray(recent)) throw new Error();
    if (!session.credentials) activateAccount(credentials,recent);
  } catch {
    if (!session.credentials) notice(t('accountRestoreFailed'));
  }
}

async function initialize() {
  try {
    const response = await fetch('/api/state');
    if (!response.ok) throw Error();
    const state = await response.json();
    if (state.lang==='en') ui.lang='en';
    if (state.theme==='light') ui.theme='light';
    if (Number.isSafeInteger(state.routeGame) && state.routeGame>0) ui.routeGame=state.routeGame;
    if (Number.isInteger(state.last)) ui.last=Math.max(0,Math.min(missions.length,state.last));
    for (const key of ['storyDone','checks','manual','chapters']) {
      if (state[key] && typeof state[key]==='object' && !Array.isArray(state[key])) ui[key]=state[key];
    }
  } catch {
    notice(t('noRead'));
  }
  render();
  void restoreAccount();
}
void initialize();
