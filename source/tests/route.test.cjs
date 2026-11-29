'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const ctx = vm.createContext({});
for (const name of ['vcs-catalog','vcs-guide','route']) {
  const filename = path.join(__dirname,'..','web',name+'.js');
  vm.runInContext(fs.readFileSync(filename,'utf8'),ctx,{filename});
}

test('PS2 route and achievement catalog contain unique records', () => {
  assert.equal(vm.runInContext('missions.length',ctx),59);
  assert.equal(vm.runInContext('new Set(missions.map(missionKey)).size',ctx),59);
  assert.equal(vm.runInContext('new Set(vcsCatalog.map(row=>row[0])).size',ctx),167);
});

test('mission-linked warnings are suppressed when earned', () => {
  assert.equal(vm.runInContext('warningFor("Cholo Victory",()=>false)[0][0]',ctx),336371);
  assert.equal(vm.runInContext('warningFor("Cholo Victory",()=>true).length',ctx),0);
  assert.equal(vm.runInContext('warningFor("Cleaning House",()=>false).length',ctx),0);
});

test('recommendations exclude played titles and rotate when enough remain', () => {
  const result = vm.runInContext(`
    const games = Array.from({length:9},(_,i)=>({ID:i+1,Title:'Sonic Game '+i,NumAchievements:(i+1)*3}));
    const input = [{consoleId:1,consoleName:'Genesis',games}];
    const recent = [{consoleId:1,title:'Sonic'}];
    const seen = new Set([1,2]);
    const first = pickRecommendations(input,recent,seen,new Set(),()=>0);
    const second = pickRecommendations(input,recent,seen,new Set(first.map(game=>game.id)),()=>0);
    JSON.stringify({first:first.map(game=>game.id),second:second.map(game=>game.id)});
  `,ctx);
  const {first,second} = JSON.parse(result);
  assert.equal(first.length,3);
  assert.equal(second.length,3);
  assert.equal(new Set([...first,...second]).size,6);
  assert.ok([...first,...second].every(id=>id>2));
});

test('bonus sets are filtered even when the name starts with a decorated subset', () => {
  assert.equal(vm.runInContext('isExtraSet({Title:"Tokyo Xtreme Racer [Subset - Challenge]"})',ctx),true);
  assert.equal(vm.runInContext('isExtraSet({Title:"A bonus set",ParentGameID:321})',ctx),true);
  assert.equal(vm.runInContext('isExtraSet({Title:"Drakengard"})',ctx),false);
});

test('the automatically generated route follows progression and puts victory last', () => {
  const labels = vm.runInContext(`JSON.stringify((()=>{
    const targets = gameTargets({
      a:{ID:1,DisplayOrder:1,Type:'win_condition'},
      b:{ID:2,DisplayOrder:2,Type:'progression',DateEarnedHardcore:'2026-01-01'},
      c:{ID:3,DisplayOrder:3,Type:'progression'},
      d:{ID:4,DisplayOrder:4,Type:'missable'},
    });
    return {route:targets.route.map(a=>a.ID),next:targets.next.ID,missables:targets.missables.map(a=>a.ID)};
  })())`,ctx);
  assert.deepEqual(JSON.parse(labels),{route:[2,3,1],next:3,missables:[4]});
});

test('an untyped set offers a target without inventing a story route', () => {
  assert.equal(vm.runInContext('gameTargets({a:{ID:1,Type:"missable"},b:{ID:2}}).next.ID',ctx),2);
  assert.equal(vm.runInContext('gameTargets({a:{ID:1},b:{ID:2}}).route.length',ctx),0);
  assert.equal(vm.runInContext('gameTargets({a:{ID:1,DateEarned:"2026-01-01"}}).next',ctx),undefined);
});
