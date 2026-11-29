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
