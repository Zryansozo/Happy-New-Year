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

await p.evaluate(()=>{
localStorage.setItem('lilies-last','12');
localStorage.setItem('lilies-visited','[1,2]');
localStorage.setItem('lilies-lines-0','123');
});
await p.reload();
await click("Open the journal");
await p.locator(".c1").waitFor();
await click("Next");
await check(2);
const poem=async()=>{
 await click("Let me read you");
 await p.waitForFunction(()=>document.querySelector(".bottom span")?.textContent.match(/^1\D.*\/ [1-9]/));
 assert.equal(await p.locator('.lines:not(.measure)').first().innerText().then(s=>s.length>0),true);
 await click("Forward a page");
 assert.ok(!(await p.locator(".bottom span").innerText()).startsWith("1"));
 await click("Close");
};
await p.setViewportSize({width:390,height:740});
await poem();await poem();
await click("For Sophal");
await click("Poetry");await check(16);await click("For Sophal");
await click("Midnight IST");await check(17);await click("For Sophal");
await p.reload();await click("Continue reading");await p.locator('.c2').waitFor();await poem();
await click("Next");await check(3);
await click("For Sophal");await click("Continue reading");await p.locator(".c3").waitFor();
await click("For Sophal");await click("From the beginning");await check(1);
await p.reload();await click("Continue reading");await p.locator(".c1").waitFor();
console.log("Resume, invalid save, shortcuts, restart and poem reopening passed");
await b.close()})().catch(e=>{console.error(e);process.exit(1)})