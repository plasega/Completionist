'use strict';

const gtaGroups = {'GTA IV': 'Ana oyun', TLAD: 'The Lost and Damned', TBoGT: 'The Ballad of Gay Tony'};
const gtaGuideLabels = {risk:'Kaçırılabilir', hikaye:'Hikâye', yan:'Yan hedef', toplama:'Uzun hedef'};
const gtaAchievementKey = name => norm(String(name).replace(/^\s*(?:TLAD|TBoGT)\s*:\s*/i, ''));
const gtaEntry = achievement => gtaGuideData.get(gtaAchievementKey(achievement.name));
const gtaRouteState = () => S.gtaGuide ?? {group:'GTA IV', stages:{}, deferred:{}};
const gtaStage = group => {
  const configured = gtaRouteState().stages?.[group];
  if (Number.isInteger(configured)) return Math.max(0, Math.min(configured, gtaStages[group].length - 1));
  const earnedKey = name => G().ach.some(a => a.done && gtaAchievementKey(a.name) === norm(name));
  if (group === 'GTA IV') return S.tasks.story === 1 || earnedKey('You Won!') ? 5 : earnedKey('That Special Someone') ? 4 : earnedKey('Full Exploration') ? 3 : earnedKey('Lowest Point') ? 1 : 0;
  if (group === 'TLAD') return earnedKey('Easy Rider') ? 3 : earnedKey('The Lost Boy') ? 2 : 0;
  return earnedKey('Maestro') ? 3 : 0;
};

function mergeGtaAchievements(catalog, previous = []) {
  const existing = new Map(previous.map(a => [gtaAchievementKey(a.name), a]));
  return catalog.map(a => {
    const old = existing.get(gtaAchievementKey(a.name));
    return {...a, ...old, name:a.name, group:a.group, desc:a.desc};
  });
}

function gtaAvailable(a) {
  const entry = gtaEntry(a);
  return !!entry && entry.stage <= gtaStage(a.group);
}

function gtaSuggestions(group = 'GTA IV') {
  const stage = gtaStage(group);
  const elapsed = String(G().time ?? '').split(':');
  const minutes = Number(elapsed[0]) * 60 + Number(elapsed[1] || 0);
  const priority = {risk:0, yan:1, hikaye:2, toplama:3};
  return G().ach.filter(a => {
    const key = gtaAchievementKey(a.name);
    if (a.group !== group || a.done || !gtaAvailable(a)) return false;
    if (key === norm('Driving Mr. Bellic') && (gtaRouteState().deferred?.roman ?? true)) return false;
    if (key === norm('Liberty City Minute') && (stage === 5 || minutes >= 1800)) return false;
    if (key === norm('Key To The City') && Number(G().progress) < 100) return false;
    return true;
  }).sort((a,b) => priority[gtaEntry(a).kind] - priority[gtaEntry(b).kind]);
}

function gtaGuideCard(a, index, spoilerSafe = false) {
  const entry = gtaEntry(a);
  const storyHidden = spoilerSafe && entry.kind === 'hikaye' && !a.done;
  return `<article class="gta-card"><small>${index}. ${gtaGuideLabels[entry.kind]}</small><h3>${storyHidden ? 'Ana hikâyede ilerle' : E(a.name)}</h3><p>${E(entry.method)}</p>${!storyHidden ? `<button data-action="gtaDone" data-id="${E(a.name)}">Yerelde tamamladım</button>` : ''}</article>`;
}

function gtaGuidePage() {
  const state = gtaRouteState(), group = gtaStages[state.group] ? state.group : 'GTA IV';
  const stage = gtaStage(group), rows = G().ach.filter(a => a.group === group);
  const picks = gtaSuggestions(group).slice(0, 3);
  const hasRoman = G().ach.some(a => gtaAchievementKey(a.name) === norm('Driving Mr. Bellic') && !a.done);
  const romanDeferred = state.deferred?.roman ?? true;
  return `<section class="gta-guide">
  <div class="gta-guide-hero"><p>GRAND THEFT AUTO IV · COMPLETE EDITION</p><h1>Liberty City rehberi</h1><div class="gta-metrics">
  <div><span>Steam başarımları</span><strong>${achieved(G())} / 55</strong></div><div><span>Ana oyun · Game Progress</span><strong>${G().progress == null ? '—' : '%' + fmt(G().progress)}</strong></div>
  </div></div>
  <div class="gta-toolbar panel"><label>Bölüm <select id="gtaGroup">${Object.entries(gtaGroups).map(([key,title])=>`<option value="${key}" ${key===group?'selected':''}>${title}</option>`).join('')}</select></label>
  <label>Hikâye aşaması <select id="gtaStage">${gtaStages[group].map((label,i)=>`<option value="${i}" ${i===stage?'selected':''}>${label}</option>`).join('')}</select></label>
  <button data-action="syncGame">↻ Steam ile eşitle</button><button data-go="check">Ana oyun %100 listesi</button></div>
  ${group === 'GTA IV' && hasRoman ? `<div class="notice">Driving Mr. Bellic · ${romanDeferred ? 'Roman’ın taksi hizmeti için beklemede.' : 'Taksi hizmeti uygun olduğunda final kararından önce tamamla.'} <button data-action="gtaRoman">${romanDeferred ? 'Taksi hizmeti erişilebilir' : 'Şimdilik beklet'}</button></div>` : ''}
  <h2>Sırada ne yapmalıyım?</h2><div class="gta-picks">${picks.map((a,i)=>gtaGuideCard(a,i+1,true)).join('') || '<p>Bu aşamada önerilecek hedef kalmadı. Hikâyede ilerlediysen aşamayı güncelle.</p>'}</div>
  <h2>${gtaGroups[group]} başarımları <small>${rows.filter(a=>a.done).length} / ${rows.length}</small></h2>
  <p class="muted">İleri aşamaların adları ve yöntemleri kapalıdır. Açtığında hikâye ayrıntıları görülebilir.</p>
  <div class="panel gta-list">${rows.map((a,i)=>{
    const entry=gtaEntry(a), visible=a.done || (gtaAvailable(a)&&entry.kind!=='hikaye');
    return `<details><summary>${a.done?'✓ ':''}${visible?E(a.name):'Gizli hedef '+(i+1)} <small>${a.done?'Tamamlandı':visible?gtaGuideLabels[entry.kind]:'Spoiler korumalı'}</small></summary>
    <div class="gta-detail"><h3>${E(a.name)}</h3><p>${E(entry.method)}</p><p class="muted">${E(gtaStages[group][entry.stage])}</p><label><input type="checkbox" data-ach="${E(a.name)}" ${a.done?'checked':''}> Yerel arşivde tamamlandı</label></div></details>`;
  }).join('')}</div>
  <p class="gta-links"><a href="https://steamcommunity.com/achievements/12210" target="_blank" rel="noopener">Steam listesi ↗</a> · <a href="https://www.gtabase.com/grand-theft-auto-iv/100-completion-gta4" target="_blank" rel="noopener">%100 kaynak ve haritalar ↗</a></p></section>`;
}

const gameGuide = guide;
guide = function () { return active()?.id === gta ? gtaGuidePage() : gameGuide(); };
next = function () { return gtaSuggestions()[0]; };

document.addEventListener('change', event => {
  const {id,value} = event.target;
  if (!['gtaGroup','gtaStage'].includes(id)) return;
  const state = S.gtaGuide ??= {group:'GTA IV', stages:{}, deferred:{}};
  if (id === 'gtaGroup' && gtaStages[value]) state.group = value;
  if (id === 'gtaStage') (state.stages ??= {})[state.group || 'GTA IV'] = Number(value);
  change();
});

document.addEventListener('click', event => {
  const data = event.target.closest('button')?.dataset;
  if (data?.action === 'gtaRoman') {
    const state = S.gtaGuide ??= {group:'GTA IV', stages:{}, deferred:{}};
    const deferred = state.deferred ??= {};
    deferred.roman = !(deferred.roman ?? true);
    change();
  }
  if (data?.action === 'gtaDone') toggleAch(G(),data.id,true);
});
