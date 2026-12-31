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

await click("Open the journal");await p.locator(".c1").waitFor();await click("For Sophal");
const pet=p.getByRole('button',{name:"Pet Browncess"});
for(const [width,height] of [[1280,800],[390,780],[844,390]]){
await p.setViewportSize({width,height});await wait(500);
const bubble=pet.locator('.puppyBubble');
assert.match(await bubble.innerText(),/Pet me!/);
await p.screenshot({path:"check-invite"+width+".png"});
await bubble.click();await wait(600);
assert.match(await bubble.innerText(),/Hi, Sophal!/);
assert.equal(await pet.getAttribute("data-awake"),"true");
await p.screenshot({path:"check-dog"+width+".png"});
await pet.press('Enter');await wait(300);await click("Continue reading");await p.locator(".c1").waitFor();await click("For Sophal");await wait(600);
}
await p.setViewportSize({width:390,height:780});
await click("Chapters");await p.locator('dialog .list button').nth(9).click();await click("Browncess");await wait(800);
assert.match(await p.locator('.reveal').innerText(),/Oh look, Browncess is also here!/);
await pet.locator('.puppyBubble').click();await wait(800);await p.screenshot({path:"check-dogfriend.png"});
await wait(11600);assert.equal(await pet.getAttribute("data-awake"),"false");
assert.match(await pet.locator('.puppyBubble').innerText(),/Pet me!/);
console.log("Cover, pet, chapter 10 and sleep passed");await b.close()})().catch(e=>{console.error(e);process.exit(1)})