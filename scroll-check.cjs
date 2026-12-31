const {chromium}=require('playwright-core');
(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
const p=await b.newPage({timezoneId:'America/New_York',viewport:{width:1280,height:800}});
p.on('response',r=>{if(r.status()>=400)throw Error(r.url())});p.on('pageerror',e=>{throw e});p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,200))});
await p.addInitScript(()=>{const real=Date.now;let base=real(); Date.now=()=>Date.parse('2026-12-31T18:00:00Z')+real()-base+Number(sessionStorage.getItem("jump")||0)})
await p.goto('http://127.0.0.1:4287');p.setDefaultTimeout(13000);
const click=name=>p.getByRole('button',{name,exact:true}).click();
const shot=async name=>{await p.waitForTimeout(1100);await p.screenshot({path:'check-'+name+'.png'})};
await p.waitForTimeout(1550);
const assert=require('node:assert/strict');
const wait=ms=>p.waitForTimeout(ms);
const wheel=async dir=>{await p.mouse.wheel(0,dir);await wait(90)};
const check=async n=>{assert.ok(await p.locator('.c'+n).count(),'expected chapter '+n)};
await p.evaluate(()=>localStorage.setItem('lilies-calm','true'));await p.reload();
await click('Midnight IST');
for(let [width,height] of [[1280,680],[390,780],[844,390]]){
await p.setViewportSize({width,height});await wait(250);
for(const action of ['Preview midnight','Your letter','Open your letter','Home']){
const state=await p.evaluate(()=>{
const get=s=>document.querySelector(s),r=s=>get(s).getBoundingClientRect(),left=r('.leftPage'),right=r('.rightPage'),book=r('.chapter'),mobile=innerWidth<=760,scroller=get(mobile?'.chapter':'.rightPage');
const letter=get('.paper');
const first=letter&&r('.paper p').top;
const label=get('.envelope b')||get('.paper p:last-child')||get('.rightPage .link:last-child');
scroller.scrollTop=scroller.scrollHeight;
return [mobile||Math.abs(left.top-right.top)<2,Math.floor(label.getBoundingClientRect().bottom-book.bottom),!letter||first>book.top&&first<book.bottom,scroller.scrollTop];
});
console.log(width,action,state);assert.ok(state[0]&&state[1]<=1&&state[2]);
if(action==='Home')break;
await click(action);await wait(120)
}
await click('Home');await click('Happy 2027');await click('Return to real time');
}
await p.setViewportSize({width:390,height:740});await wait(250);await p.mouse.move(182,411);
await wheel(1400);await wheel(450);await wheel(250);await check(17);
await wheel(-1400);await wheel(-200);await check(17);
await wait(500);await wheel(-120);await check(16);
await wheel(1800);await wheel(100);await check(16);
await wait(500);await wheel(120);await check(17);console.log('wheel pass');
await click('Chapters');await p.locator('dialog .list button').nth(9).click();await click('Snacks');await click('Open the fridge');assert.ok((await p.locator('.reveal').innerText()).includes('Kinder Joy'));
await click('Chapters');await p.locator('dialog .list button').nth(1).click();await click('Let me read you');
await wait(300);await p.mouse.move(184,370);
await wheel(120);await wheel(60);await wheel(20);assert.ok((await p.locator('.bottom span').innerText()).startsWith('2'));
await wait(520);await wheel(-120);assert.ok((await p.locator('.bottom span').innerText()).startsWith('1'));
console.log('fridge and reader pass');await b.close()})().catch(e=>{console.log(e.message,e.stack.slice(0,350));process.exit(1)})