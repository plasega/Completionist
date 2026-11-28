'use strict';

let retroCandidates = null;
let retroPicks = [];
let retroPartial = false;

function pickRetroGames(candidates, archive, previous) {
  const owned = new Set(archive.map(game => game.id));
  const finishedGames = archive.filter(finished);
  const words = new Set(finishedGames.flatMap(game => tokens(game.name)));
  const systems = new Set(finishedGames.map(game => game.platform));
  const past = new Set(previous.map(game => game.id));
  const seen = new Set();
  return candidates.filter(game => {
    if (!Number.isInteger(game.id) || game.id <= 0 || owned.has('retro:' + game.id) || seen.has(game.id)) return false;
    seen.add(game.id);
    return true;
  }).map(game => {
    const matches = tokens(game.title).filter(word => words.has(word)).length;
    const affinity = Math.min(matches, 3) * 1.5 + (systems.has('Retro · ' + game.system) ? 1 : 0);
    return {game, score: affinity + Math.random() * 4 - (past.has(game.id) ? 12 : 0)};
  }).sort((a,b) => b.score - a.score || a.game.id - b.game.id).slice(0,3).map(row => row.game);
}

function recHTML() {
  const picks = retroPicks.filter(game => !S.games.some(entry => entry.id === 'retro:' + game.id));
  return `<section><div class="split"><h2>RetroAchievements oyun önerileri</h2><button data-action="retroRefresh">${retroCandidates ? 'Yeni öneriler getir' : 'Önerileri getir'}</button></div>
  <p class="muted">${retroPartial ? 'Katalogların bir kısmı erişilebilir durumda.' : ''} ${settings.retroKey ? 'Bitirdiğin oyunlarla ortak ad ve platformlar seçimde ağırlık taşır.' : 'Önerileri almak için Ayarlar’dan RetroAchievements API anahtarını ekle.'}</p>
  <div class="grid3">${picks.map(game => `<article class="panel gamecard">${game.icon?.startsWith('/') ? img('https://media.retroachievements.org'+game.icon) : ''}<h3>${E(game.title)}</h3><small>${E(game.system)} · ${game.total} başarım</small><a href="https://retroachievements.org/game/${game.id}" target="_blank" rel="noopener">RetroAchievements sayfası ↗</a><button data-action="retroPick" data-id="${game.id}">Sıraya ekle</button></article>`).join('') || (retroCandidates ? '<p>Arşivin dışında önerilebilecek oyun bulunamadı.</p>' : '')}</div></section>`;
}

const originalSettingsPage = settingsPage;
settingsPage = function () {
  return originalSettingsPage() + '<div class="panel" style="margin-top:14px"><a class="button" href="https://github.com/sponsors/plasega" target="_blank" rel="noopener">♡ Geliştiriciyi destekle</a></div>';
};

document.addEventListener('click', event => {
  const data = event.target.closest('button')?.dataset;
  if (data?.action === 'openGtaGuide') selectGame(gta, 'guide');
  if (data?.action === 'retroRefresh') run(async () => {
    if (!retroCandidates) {
      const result = await api('retroSuggestions', {});
      retroCandidates = result.games;
      retroPartial = !!result.partial;
    }
    retroPicks = pickRetroGames(retroCandidates,S.games,retroPicks);
    render();
  });
  if (data?.action === 'retroPick') {
    const game = retroPicks.find(item => item.id === Number(data.id));
    if (!game) return;
    addGame({id:'retro:'+game.id,name:game.title,platform:'Retro · '+game.system,total:game.total,cover:game.icon?.startsWith('/')?'https://media.retroachievements.org'+game.icon:''});
    retroPicks = pickRetroGames(retroCandidates,S.games,retroPicks);
    change();
    toast('RetroAchievements oyunu sıraya eklendi');
  }
});

const previousHome = home;
home = function () {
  const page = previousHome();
  return active() ? page : page + '<p><button data-action="openGtaGuide">GTA IV başarım rehberi →</button></p><div class="panel" style="margin-top:18px">'+recHTML()+'</div>';
};
