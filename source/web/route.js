'use strict';

const missions = [
  'Soldier', 'Cleaning House', 'Conduct Unbecoming', 'Cholo Victory', 'Shakedown',
  'Fear the Repo', 'Boomshine Blowout', 'When Funday Comes', 'Waking Up the Neighbors',
  'O, Brothel, Where Art Thou?', "Takin’ Out the White-Trash", 'Got Protection?', 'Truck Stop',
  'Marked Men', 'D.I.V.O.R.C.E.', 'To Victor, the Spoils', 'Jive Drive', 'Hose the Hoes',
  'The Audition', 'Robbing the Cradle', 'Money for Nothing', 'Nice Package', 'Balls',
  'Papi Don’t Screech', 'Havana Good Time', 'Caught as an Act', 'Leap and Bound',
  'The Bum Deal', 'Snitch Hitch', 'From Zero to Hero', 'Brawn of the Dead',
  'Accidents Will Happen', 'Blitzkrieg', 'The Mugshot Longshot', 'Hostile Takeover',
  'Unfriendly Competition', 'High Wire', 'Turn on, Tune in, Bug out', "The Colonel's Coke",
  'Kill Phil', 'Say Cheese', 'Home’s on the Range', 'Taking the Fall', 'White Lies',
  'Where it Hurts Most', 'Purple Haze', 'Kill Phil: Part 2', 'Steal the Deal', 'The Exchange',
  'Farewell To Arms', 'Burning Bridges', 'Blitzkrieg Strikes Again', 'Lost and Found',
  'Domo Arigato Domestoboto', 'So Long Schlong', 'In the Air Tonight', 'Light My Pyre',
  'Over the Top', 'Last Stand',
];

const sideGuides = [
  {id:336221, after:3, name:['Taksi görevleri','Taxi Driver'],
    when:['Taksi kullanabildiğin ilk serbest dolaşımda. Bu rota, ilk sığınağı açtıktan sonra önerir.','Available in free roam when you can use a taxi. This route suggests starting after your first safehouse.'],
    start:['Little Havana veya Viceport çevresinde trafikten bir taksi al. Ekrandaki yan görev komutuyla başlat.','Find a cab in traffic around Little Havana or Viceport. Start Taxi Driver with the on-screen side mission control.'],
    method:['50 yolcu taşı veya taksi görevinden 5.000 $ kazan. Kısa teslimatları temiz sürüşle birbirine ekle. Ters sokağa girmeden önce haritaya bak. Sayaç birden fazla oturumda birikir.','Deliver 50 fares or earn $5,000 from Taxi Driver. Chain short fares with clean driving and check the map before committing to a one-way route. Your count carries across attempts.'],
    retry:['Taksi hasar alırsa yeni bir taksiye geç. Önceki teslimatların sayısını istatistiklerden kontrol et, ardından oyunu kaydet.','If the cab is damaged, start again in another cab. Verify your cumulative fares in the stats and save the game.']},
  {id:336223, after:3, name:['İtfaiye görevleri','Firefighter'],
    when:['İtfaiye aracıyla serbest dolaşımda. Bu rota ilk sığınaktan sonra önerir.','Start in a firetruck during free roam. This route suggests starting after the first safehouse.'],
    start:['Batı adasında bir itfaiye aracı bul. Görevi başlatmadan önce önünü trafiğe kapatmayacak şekilde konumlan.','Find a firetruck on the west island. Park so you have a clear path out before starting.'],
    method:['15. seviyeye kadar ilerle. Kamyonu alevlerin dibine sokma. Yaklaşırken yavaşla, aracı düz bırakıp suyla önce yanan aracı, ardından uzaklaşan insanları söndür.','Clear level 15. Slow down before the fire, leave the truck facing forward, and aim at the burning vehicle first, then the people running away.'],
    retry:['Bir seri bozulursa yeni denemeye başlamadan önce istatistiklerde ulaştığın seviyeyi kontrol et. Temiz ve trafiği az bir başlangıç noktası seç.','If your run ends, check the highest level in the stats before retrying. Restart from a clear, low-traffic spot.']},
  {id:336224, after:3, name:['Ambulans görevleri','Paramedic']},
  {id:336222, after:3, name:['Polis görevleri','Vigilante']},
  {id:336238, after:16, name:['Koruma işletmesi','Protection Racket']},
  {id:336225, after:30, name:['Sahil devriyesi','Beach Patrol']},
];

const checklist = [
  ['all-story','59 ana görev','59 story missions'],
  ['empire','30 işletme ve 6 iş kolunda en yüksek itibar','30 empire sites and maximum respect in all six businesses'],
  ['impound','32 el konulan araç','32 Civil Asset Forfeiture Impound vehicles'],
  ['vehicle','Araç yan görevleri','Vehicle side missions'],
  ['air','Hava kurtarma, helikopter ve sahil görevleri','Air Rescue, Fire Copter and Beach Patrol'],
  ['races','Yarışlar ve zamana karşı etkinlikler','Races and time trials'],
  ['balloons','99 kırmızı balon','99 red balloons'],
  ['jumps','36 benzersiz atlayış','36 unique stunt jumps'],
  ['rampages','PS2 rampage görevleri','PS2 rampages'],
  ['challenge','Atış poligonu, golf ve PS2 hasar etkinlikleri','Shooting range, golf and PS2 destruction challenges'],
];

function missionKey(name) {
  return name.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g,'');
}

function warningFor(nextName, unlocked, catalog = vcsCatalog) {
  if (!nextName) return [];
  const extra = {336371:'Cholo Victory',336278:'Home’s on the Range',336373:'Truck Stop'};
  return catalog.filter(([id,,kind,group,arg]) => {
    const mission = extra[id] || (group === 'vehicle' ? arg[0] : '');
    return kind === 'missable' && mission && !unlocked(id) && missionKey(mission) === missionKey(nextName);
  });
}

function pickRecommendations(catalogs, recent, seen, excluded, random = Math.random) {
  const candidates = [];
  const added = new Set();
  const normal = name => name.toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(w=>w.length>3);
  const tastes = new Set(recent.flatMap(game => normal(game.title)));
  const preferred = recent[0]?.consoleId;
  catalogs.forEach(({consoleId, consoleName, games}) => {
    for (const game of games) {
      const id = Number(game.ID);
      const count = Number(game.NumAchievements);
      if (!id || !(count > 0) || seen.has(id) || added.has(id) || isExtraSet(game)) continue;
      added.add(id);
      const overlap = normal(game.Title || '').filter(word => tastes.has(word)).length;
      candidates.push({id,title:game.Title,icon:game.ImageIcon,ingame:game.ImageIngame,box:game.ImageBoxArt,consoleId,consoleName,count,overlap,jitter:random()});
    }
  });
  const fresh = candidates.filter(item => !excluded.has(item.id));
  const available = fresh.length >= 3 ? fresh : candidates;
  const selected = [];
  const choose = (reason, score, eligible = () => true) => {
    const best = available.filter(item => eligible(item) && !selected.some(pick => pick.id===item.id))
      .sort((a,b) => score(b)+b.jitter-score(a)-a.jitter)[0];
    if (best) selected.push({...best, reason});
  };
  choose('similar', item => 50*item.overlap+10*(item.consoleId===preferred), item=>item.overlap>0);
  if (!selected.length) choose('sameConsole', item=>10*(item.consoleId===preferred));
  choose('shortSet', item=>5*(item.consoleId===preferred)-item.count/10);
  choose('discovery', item=>4*(item.consoleId!==preferred)+item.overlap);
  return selected;
}

function isEarned(achievement) {
  return Boolean(achievement.DateEarned || achievement.DateEarnedHardcore);
}

function gameTargets(achievements) {
  const ordered = Object.values(achievements || {}).filter(item=>Number(item?.ID)>0)
    .sort((a,b)=>(a.DisplayOrder ?? Infinity)-(b.DisplayOrder ?? Infinity) || a.ID-b.ID);
  const kind = item => String(item.Type || '').toLowerCase().replaceAll('-','_');
  const progression = ordered.filter(item=>['progression','win_condition'].includes(kind(item)));
  const route = progression.filter(item=>kind(item)==='progression')
    .concat(progression.filter(item=>kind(item)==='win_condition'));
  const remaining = ordered.filter(item=>!isEarned(item));
  const next = route.find(item=>!isEarned(item)) || remaining.find(item=>kind(item)!=='missable') || remaining[0];
  const missables = remaining.filter(item=>kind(item)==='missable' && item!==next);
  const optional = remaining.filter(item=>!route.includes(item) && !missables.includes(item) && item!==next);
  return {ordered,route,next,missables,optional};
}

function isExtraSet(game) {
  return Number(game.ParentGameID) > 0 || /\[subset\b|\(subset\b|^\s*~/i.test(game.Title || '');
}
