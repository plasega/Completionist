'use strict';

const library = {query:'',system:'',sets:false,limit:36};

function positiveCount(value) {
  const count = Number(value);
  return Number.isFinite(count) && count>0 ? Math.floor(count) : 0;
}
function libraryGame(game) {
  return {
    id:positiveCount(game.GameID ?? game.ID), title:game.Title, consoleId:positiveCount(game.ConsoleID),
    consoleName:game.ConsoleName, icon:game.ImageIcon, ingame:game.ImageIngame, box:game.ImageBoxArt,
    total:positiveCount(game.NumPossibleAchievements ?? game.AchievementsTotal ?? game.MaxPossible ?? game.NumAchievements),
    earned:Math.max(positiveCount(game.NumAchieved ?? game.NumAwarded ?? game.NumAwardedToUser),
      positiveCount(game.NumAchievedHardcore ?? game.NumAwardedHardcore ?? game.NumAwardedToUserHardcore)),
  };
}
function knownGames() {
  const map = new Map();
  for (const game of [...session.recent,...session.history,...session.picks]) {
    if (game.id && !map.has(game.id)) map.set(game.id,game);
  }
  return [...map.values()];
}
function mediaURL(path) {
  return typeof path==='string' && /^\/(Images|Badge)\/[A-Za-z0-9_.-]+$/.test(path)
    ? 'https://media.retroachievements.org' + path : '';
}
function heroMarkup(title,subtitle,image,metrics='') {
  return `<section class="game-overview"><div class="hero ${image?'has-art':''}">
    ${image?`<img class="hero-art" src="${esc(image)}" alt="">`:''}
    <div class="hero-body"><h1>${esc(title)}</h1><p>${esc(subtitle)}</p></div></div>
    ${metrics?`<div class="stats">${metrics}</div>`:''}</section>`;
}
function cover(game) {
  const special = game.id===2762;
  const screenshot = mediaURL(game.ingame);
  const box = mediaURL(game.box);
  const icon = mediaURL(game.icon);
  const url = special ? '/coast.jpg' : screenshot || box || icon;
  const cls = !special && !screenshot ? (box?'box':'icon-art') : '';
  return `<span class="cover-art">${url?`<img class="${cls}" loading="lazy" alt="" src="${esc(url)}">`:''}</span>`;
}
function libraryGames() {
  const all = knownGames();
  const vcs = all.find(game=>game.id===2762);
  return [{...vcs,id:2762,title:vcsName,consoleId:21,consoleName:'PlayStation 2',
    total:session.progress?.NumAchievements || vcsCatalog.length,
    earned:Math.max(positiveCount(session.progress?.NumAwardedToUser),positiveCount(session.progress?.NumAwardedToUserHardcore),vcs?.earned || 0)
  },...all.filter(game=>game.id!==2762 && game.total!==undefined)];
}
function renderLibrary() {
  const games = libraryGames();
  const systems = new Map(games.filter(game=>game.consoleId && game.consoleName).map(game=>[String(game.consoleId),game.consoleName]));
  if (library.system && !systems.has(library.system)) library.system='';
  $('#content').innerHTML = `<div class="page"><h1>${t('library')}</h1>
    <div class="filters"><label>${t('gameSearch')}<input id="library-query" type="search" value="${esc(library.query)}"></label>
    <label>${t('console')}<select id="console-filter"><option value="">${t('allConsoles')}</option>
    ${[...systems].sort((a,b)=>a[1].localeCompare(b[1])).map(([id,name])=>`<option value="${id}" ${library.system===id?'selected':''}>${esc(name)}</option>`).join('')}</select></label>
    <label class="inline"><span><input type="checkbox" id="library-with-sets" ${library.sets?'checked':''}> ${t('setsOnly')}</span></label></div>
    <div id="library-games"></div>
    ${!session.credentials ? `<p class="content-note">${t('noRecent')}</p>` : session.historyTask ?
      `<p class="content-note" role="status">${t('loading')}</p>` : session.historyError ?
      `<p class="content-note"><button id="library-retry" type="button">${t('reloadLibrary')}</button></p>` : ''}</div>`;
  renderLibraryCards();
}
function renderLibraryCards() {
  const query = library.query.trim().toLocaleLowerCase();
  const matches = libraryGames().filter(game=>(!library.system || library.system===String(game.consoleId)) &&
    (!library.sets || game.total>0) && String(game.title || '').toLocaleLowerCase().includes(query));
  $('#library-games').innerHTML = `<div class="cards library-grid">${matches.slice(0,library.limit).map(game=>`
    <button type="button" class="card cover-card" data-game="${game.id}">${cover(game)}
    <span class="cover-body"><strong>${esc(game.title)}</strong><small>${esc(game.consoleName || '')}</small></span>
    <span class="library-progress">${game.total ? `<small>${game.earned} / ${game.total} ${t('achievements').toLowerCase()}</small><progress aria-label="${t('achievements')}" max="${game.total}" value="${game.earned}"></progress>`
    : `<small>${t('noSet')}</small>`}</span><span class="row-arrow" aria-hidden="true">›</span></button>`).join('')}</div>
    ${matches.length>library.limit ? `<button type="button" id="library-more" class="group">${t('more')}</button>`
    : !matches.length ? `<p class="content-note">${t('noResults')}</p>` : ''}`;
}
function renderSuggestions() {
  $('#content').innerHTML = `<div class="page"><div class="section-title"><h1>${t('suggestions')}</h1>
    ${session.credentials ? `<button type="button" class="primary" id="refresh" ${session.busy?'disabled':''}>${t(session.busy?'loading':'refresh')}</button>` : ''}</div>
    ${session.credentials ? '' : `<p>${t('noRecent')}</p>`}
    <div class="cards suggestion-grid group">${session.picks.map(game=>`<article class="card cover-card">${cover(game)}
    <div class="cover-body"><small>${esc(game.consoleName)} · ${game.count} ${t('achievements').toLowerCase()}</small>
    <h3>${esc(game.title)}</h3><p>${t(game.reason)}</p>
    <div class="actions"><button type="button" data-game="${game.id}">${t('route')}</button>${officialLink(game.id,'RetroAchievements','game')}</div></div></article>`).join('')}</div></div>`;
}
function gameAchievementButton(item) {
  return `<button type="button" class="card" data-achievement="${positiveCount(item.ID)}"><strong>${isEarned(item)?'✓ ':''}${esc(item.Title)}</strong></button>`;
}
function chapterState(id,game) {
  const guide = chapterGuides[id] || (game.consoleId===21 && /^tenchu:\s*fatal shadows$/i.test(game.title) ? tenchuGuide : null);
  if (!guide) return null;
  const completed = Math.min(guide.steps.length,positiveCount(ui.chapters[id]));
  return {...guide,completed,next:guide.steps[completed]};
}
function renderGame() {
  const {id,game,error,summary} = activeGame;
  const meta = game ? {...summary,...libraryGame(game)} : summary;
  const targets = gameTargets(game?.Achievements);
  const chapter = chapterState(id,meta);
  const completed = targets.route.filter(isEarned).length;
  const total = meta.total || targets.ordered.length;
  const hc = positiveCount(game?.NumAwardedToUserHardcore);
  const art = mediaURL(meta.ingame) || mediaURL(meta.box);
  const metrics = total ? (chapter ? metric(t('step'),chapter.completed,chapter.steps.length) : '') +
    (targets.route.length ? metric(t('routeList'),completed,targets.route.length) : '') +
    metric(t('achievements'),meta.earned || 0,total,game?`HC ${hc}`:'') : '';
  const hero = heroMarkup(meta.title || 'RetroAchievements',[meta.consoleName,'RetroAchievements'].filter(Boolean).join(' · '),art,metrics);
  if (!game || !total) {
    $('#content').innerHTML = hero + `<section class="page">${officialLink(id,'RetroAchievements','game')}
      ${error?`<p class="warning">${esc(error)}</p><button type="button" id="game-retry">${t('reloadLibrary')}</button>`:
      `<p class="content-note" role="status">${t(game?'noSetInfo':session.credentials?'loading':'progressMissing')}</p>`}</section>`;
    return;
  }
  activeGame.targets = targets;
  activeGame.chapter = chapter;
  const next = targets.next;
  $('#content').innerHTML = hero + `<div class="route-layout"><section class="center">
    <div class="section-title"><h2>${t(chapter?'step':'route')}</h2>
      ${chapter?`<label>${t('last')}<select id="chapter-select"><option value="0">${t('newGame')}</option>
      ${chapter.steps.map(([tr,en],i)=>`<option value="${i+1}" ${chapter.completed===i+1?'selected':''}>${esc(L(tr,en))}</option>`).join('')}</select></label>`:''}</div>
    ${chapter?.next?`<article class="next-card"><div class="next-copy"><small>${t('nextChapter')}</small>
      <strong>${esc(L(chapter.next[0],chapter.next[1]))}</strong></div><button type="button" class="primary" data-chapter="${chapter.completed}">${t('completeNext')}</button></article>`:''}
    ${chapter && !chapter.next?`<p class="next-card">${t('done')}</p>`:''}
    ${next?`<article class="next-card group"><button type="button" class="next-copy" data-achievement="${positiveCount(next.ID)}"><small>${t('target')}</small><strong>${esc(next.Title)}</strong></button></article>`:''}
    ${targets.route.length?`<p class="content-note">${t('raOrder')}</p><details id="ra-milestones"><summary>${t('routeList')} · ${completed}/${targets.route.length}</summary>
      <div class="achievement-list">${targets.route.map(gameAchievementButton).join('')}</div></details>`:''}
    ${targets.missables.length?`<details class="warning" id="ra-missables"><summary>${t('possibleMissables')} · ${targets.missables.length}</summary>
      <div class="achievement-list">${targets.missables.map(gameAchievementButton).join('')}</div></details>`:''}
    ${targets.optional.length?`<section class="group"><h3>${t('otherGoals')}</h3><div class="cards">${targets.optional.slice(0,4).map(gameAchievementButton).join('')}</div></section>`:''}
    <details id="ra-search"><summary>${t('allGuides')}</summary><label for="achievement-search">${t('search')}</label><input type="search" id="achievement-search" value="${esc(activeGame.search)}">
    <div class="achievement-list" id="achievement-results"></div></details>
    </section><aside class="guide" id="guide" aria-labelledby="guide-heading"></aside></div>`;
  showGameGuide();
  renderGameList();
}
function renderGameList() {
  const query = activeGame.search.trim().toLocaleLowerCase();
  const matches = activeGame.targets.ordered.filter(item=>String(item.Title || '').toLocaleLowerCase().includes(query));
  $('#achievement-results').innerHTML = matches.map(gameAchievementButton).join('') || esc(t('empty'));
}
function showGameGuide() {
  const {chapter,selected,targets,id} = activeGame;
  const item = targets.ordered.find(entry=>Number(entry.ID)===selected) || targets.next;
  const step = chapter?.next;
  const showChapter = !selected && step;
  const title = showChapter ? L(step[0],step[1]) : item?.Title || t('done');
  const text = showChapter ? L(step[2],step[3]) : item?.Description || t('guideMissing');
  const badge = !showChapter && item ? mediaURL(item.BadgeName ? '/Badge/'+item.BadgeName+'.png' : '') : '';
  $('#guide').innerHTML = `<h2 id="guide-heading" tabindex="-1">${t('guide')}</h2>${badge?`<img class="badge-art" src="${esc(badge)}" alt="">`:''}
    <h3>${esc(title)}</h3><dl><dt>${t(showChapter?'guideNotes':'targetInfo')}</dt><dd>${esc(text)}</dd></dl>
    <div class="actions">${showChapter ? `<a class="button" href="${esc(chapter.source)}" target="_blank" rel="noopener">${t('showGuide')} ↗</a>`
      : item ? officialLink(item.ID) : ''} ${officialLink(id,'RetroAchievements','game')}</div>`;
}
