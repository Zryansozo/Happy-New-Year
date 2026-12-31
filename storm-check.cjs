const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  const p = await b.newPage({
    timezoneId: "America/New_York",
    viewport: { width: 1280, height: 800 },
  });
  p.on("response", (r) => {
    if (r.status() >= 400) throw Error(r.url());
  });
  p.on("pageerror", (e) => {
    throw e;
  });
  p.on("console", (m) => {
    if (m.type() === "error") console.log(m.text().slice(0, 200));
  });
  await p.addInitScript(() => {
    const real = Date.now;
    let base = real();
    Date.now = () =>
      Date.parse("2026-12-31T18:00:00Z") +
      real() -
      base +
      Number(sessionStorage.getItem("jump") || 0);
  });
  await p.addInitScript(() => {
    window.rumbles = 0;
    const start = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (...args) {
      if (this.buffer.duration === 4) window.rumbles++;
      return start.apply(this, args);
    };
  });
  await p.goto("http://127.0.0.1:4287");
  p.setDefaultTimeout(13000);
  const click = (name) => p.getByRole("button", { name, exact: true }).click();
  const shot = async (name) => {
    await p.waitForTimeout(1100);
    await p.screenshot({ path: "check-" + name + ".png" });
  };
  await p.waitForTimeout(1550);
  const assert = require("node:assert/strict");
  const wait = (ms) => p.waitForTimeout(ms);

  const cloud = p.locator(".rainCharm"),
    pet = p.locator(".browncess");
  const phase = async (name) =>
    assert.equal(await cloud.getAttribute("data-phase"), name);
  await cloud.waitFor();
  assert.notEqual(await cloud.getAttribute("data-phase"), "idle");
  await p.waitForFunction(
    () =>
      Number(getComputedStyle(document.querySelector(".fork1")).opacity) > 0.8,
  );
  await wait(350);
  await p.screenshot({ path: "check-lightning.png" });
  await p.locator('[data-phase="prompt"]').waitFor();
  assert.ok(
    (await p
      .locator(".fork0")
      .evaluate((el) => Number(getComputedStyle(el).opacity))) > 0,
  );

  await phase("prompt");
  assert.equal(await p.evaluate(() => window.rumbles), 1);
  assert.match(await pet.innerText(), /scared T_T/);
  await p.screenshot({ path: "check-rumble.png" });
  await p.setViewportSize({ width: 390, height: 780 });
  await shot("scared");
  await pet.click();
  await phase("comfort");
  await shot("safe");
  assert.match(await pet.innerText(), /feel safe with you now <3/);
  await wait(7100);
  await phase("idle");
  console.log("storm, comfort and reset pass");
  await cloud.click();
  await phase("approach");
  await pet.click();
  await phase("comfort");
  await click("Open the journal");
  await p.locator(".c1").waitFor();
  await click("For Sophal");
  await phase("idle");
  await p.setViewportSize({ width: 844, height: 390 });
  await shot("stormShort");
  await cloud.click();
  await click("Continue reading");
  await p.locator(".c1").waitFor();
  await click("For Sophal");
  await phase("idle");
  await p.evaluate(() => {
    localStorage.setItem("lilies-calm", "true");
    localStorage.setItem("lilies-effects", "false");
  });
  await p.reload();
  await p.evaluate(() => {
    AudioContext.prototype.createBufferSource = () => {
      throw Error("unexpected sound");
    };
  });
  await wait(6200);
  assert.equal(await p.evaluate(() => window.rumbles), 0);
  await phase("prompt");
  await shot("stormPrompt");
  await wait(13000);
  await phase("idle");
  console.log("early comfort, navigation, mute, calm and timeout pass");
  await b.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
