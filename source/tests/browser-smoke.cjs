'use strict';

const assert = require('node:assert/strict');
const [origin, executablePath, modulePath] = process.argv.slice(2);
const { chromium } = require(modulePath);

const fixture = {
  GameID:19191,Title:'Def Jam: Fight for NY',ConsoleID:21,ConsoleName:'PlayStation 2',
  NumPossibleAchievements:5,NumAchieved:1,NumAchievedHardcore:1,
};
const older = {GameID:123,Title:'Old game',ConsoleID:12,ConsoleName:'PlayStation',MaxPossible:3,NumAwarded:2};
const ended = {GameID:124,Title:'Game without a set',ConsoleID:21,ConsoleName:'PlayStation 2',MaxPossible:0};
const achievements = {
  1:{ID:1,Title:'First milestone',Type:'progression',DisplayOrder:1,DateEarnedHardcore:'2026-01-01'},
  2:{ID:2,Title:'Next fixture milestone',Type:'progression',DisplayOrder:2,Description:'Complete the next fixture fight.'},
  3:{ID:3,Title:'A missable goal',Type:'missable',DisplayOrder:3},
};
const picks = Array.from({length:8},(_,i)=>({ID:200+i,Title:'Fight Game '+i,NumAchievements:i+20}))
  .concat({ID:300,Title:'Fight Game [Subset - Extra]',NumAchievements:1});

async function run() {
  const browser = await chromium.launch({executablePath,headless:true});
  try {
    const page = await browser.newPage({viewport:{width:1920,height:1080}});
    const errors = [];
    page.on('pageerror',error=>errors.push(error.message));
    const offsets = [];
    const recentRequests = [];
    await page.route('**/api/ra',async route=>{
      const {action,id,offset,key} = route.request().postDataJSON();
      let json;
      if (action==='recent') { recentRequests.push(key); json=[fixture]; }
      else if (action==='profile') json={User:'FixturePlayer',UserPic:'/UserPic/FixturePlayer.png',TotalPoints:1240,TotalSoftcorePoints:0};
      else if (action==='history') {
        offsets.push(offset);
        json={Total:3,Results:offset===0?[fixture,older]:[ended]};
      }
      else if (action==='catalog') json=picks;
      else json=id===124 ? {...ended,ID:124,NumAchievements:0,Achievements:{}} :
        {...fixture,ID:id,NumAchievements:5,NumAwardedToUser:1,Achievements:achievements};
      await route.fulfill({json});
    });
    await page.route('**/UserPic/FixturePlayer.png',route=>route.fulfill({
      contentType:'image/png',body:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAIAAAD91JpzAAAAFklEQVR4nGMsfrKGgYGBiYGBgYGBAQAYFQIHFpcaegAAAABJRU5ErkJggg==','base64'),
    }));
    await page.goto(origin);
    await page.getByRole('heading',{name:'Kütüphane',exact:true}).waitFor();
    await page.getByRole('button',{name:'Oyun rotası',exact:true}).click();
    await page.getByRole('heading',{name:'Kütüphane',exact:true}).waitFor();
    await page.getByRole('button',{name:/Grand Theft Auto: Vice City Stories/}).click();
    await page.getByRole('heading',{name:'Vice City Stories',exact:true}).waitFor();
    await page.locator('#mission').selectOption('2');
    await page.getByRole('button',{name:'Tamamladım',exact:true}).click();
    await page.getByRole('heading',{name:'Sıradaki görevde kaçırılabilir'}).waitFor();
    assert.equal(await page.locator('#mission').inputValue(),'3');
    assert.ok(await page.locator('.hero-art').evaluate(e=>e.complete && e.naturalWidth>0));
    assert.ok((await page.locator('#guide').boundingBox()).height < 500);
    await page.locator('.route-tools').waitFor();
    assert.ok((await page.locator('.navigation-rail').boundingBox()).height>=1000);
    await page.screenshot({path:'completionist-route-dark.png'});
    await page.getByRole('button',{name:'Açık tema',exact:true}).click();
    assert.equal(await page.locator('html').getAttribute('data-theme'),'light');
    await page.screenshot({path:'completionist-route-light.png'});

    await page.getByRole('button',{name:'RA hesabı'}).click();
    await page.getByLabel('Kullanıcı adı').fill('FixturePlayer');
    await page.getByLabel('Web API anahtarı').fill('fixture-key');
    await page.getByRole('button',{name:'Bağlan',exact:true}).click();
    await page.locator('#account').getByText('FixturePlayer',{exact:true}).waitFor();
    await page.locator('#account').getByText('1.240',{exact:true}).waitFor();
    assert.equal(await page.locator('#account b').last().innerText(),'0');
    assert.match(await page.locator('#account img').getAttribute('src'),/UserPic\/FixturePlayer.png$/);
    await page.getByRole('button',{name:'Kütüphane',exact:true}).click();
    await page.getByRole('button',{name:/Game without a set/}).waitFor();
    assert.deepEqual(offsets,[0,2]);
    await page.getByLabel('Başarımı olanlar').check();
    assert.equal(await page.getByRole('button',{name:/Game without a set/}).count(),0);

    await page.getByRole('button',{name:/Def Jam/}).click();
    await page.getByRole('heading',{name:'Bölüm rotası',exact:true}).waitFor();
    await page.getByRole('button',{name:'Tamamladım',exact:true}).click();
    await page.getByRole('heading',{name:'Kulüp maçları',exact:true}).waitFor();
    await page.getByRole('button',{name:/Next fixture milestone/}).click();
    await page.getByText('Complete the next fixture fight.',{exact:true}).waitFor();
    const saved = await page.request.get(origin+'/api/state');
    const local = await saved.json();
    assert.equal(local.chapters[19191],1);
    assert.equal(local.routeGame,19191);
    assert.ok(!JSON.stringify(local).includes('fixture-key'));

    await page.getByRole('button',{name:'Kütüphane',exact:true}).click();
    await page.getByRole('button',{name:'Oyun rotası',exact:true}).click();
    await page.getByRole('heading',{name:'Def Jam: Fight for NY',exact:true}).waitFor();
    await page.getByRole('button',{name:'Kütüphane',exact:true}).click();
    await page.getByRole('button',{name:/Old game/}).click();
    await page.getByRole('heading',{name:'Oyun rotası',exact:true}).waitFor();
    await page.getByRole('button',{name:/Next fixture milestone/}).waitFor();
    await page.getByRole('button',{name:'Öneriler',exact:true}).click();
    await page.waitForFunction(()=>document.querySelectorAll('.suggestion-grid article').length===3);
    assert.equal(await page.getByText(/\[Subset/).count(),0);
    const previous = await page.locator('.suggestion-grid h3').allTextContents();
    await page.getByRole('button',{name:'Yeni öneriler getir'}).click();
    await page.waitForFunction(previous=>document.querySelectorAll('.suggestion-grid h3').length===3 &&
      [...document.querySelectorAll('.suggestion-grid h3')].every(item=>!previous.includes(item.textContent)),previous);
    await page.getByRole('button',{name:'EN',exact:true}).click();
    await page.getByRole('heading',{name:'Recommendations',exact:true}).waitFor();
    for (const width of [1920,1280,480]) {
      await page.setViewportSize({width,height:900});
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    }
    const savedAccount=await (await page.request.get(origin+'/api/account')).json();
    assert.deepEqual(savedAccount,{user:'FixturePlayer'});
    await page.reload();
    await page.locator('#account').getByText('FixturePlayer',{exact:true}).waitFor();
    assert.deepEqual(recentRequests,['fixture-key',undefined]);
    assert.equal(await page.locator('html').getAttribute('data-theme'),'light');
    await page.locator('#account').click();
    await page.getByRole('button',{name:'Forget account',exact:true}).click();
    await page.getByRole('button',{name:'RA account',exact:true}).waitFor();
    assert.equal((await page.request.get(origin+'/api/account')).status(),204);
    assert.deepEqual(errors,[]);
    console.log('Browser smoke passed: full desktop layout, local progression, library paging and filtering, tailored and automatic routes, three recommendations, and TR/EN.');
  } finally {
    await browser.close();
  }
}
run().catch(error=>{console.error(error);process.exitCode=1;});
