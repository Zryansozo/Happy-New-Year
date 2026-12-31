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
  await p.goto("http://127.0.0.1:4287");
  p.setDefaultTimeout(13000);
  const click = (name) => p.getByRole("button", { name, exact: true }).click();
  const shot = async (name) => {
    await p.waitForTimeout(1100);
    await p.screenshot({ path: "check-" + name + ".png" });
  };
  await p.waitForTimeout(1550);
  await shot("home");
  await p.setViewportSize({ width: 390, height: 844 });
  await shot("mobile");
  await click("Play music");
  await click("Open the journal");
  for (let i = 1; i <= 18; i++) {
    await p.locator(".c" + i).waitFor();
    console.log(i, await p.locator("h1").innerText());
    if (i === 1) {
      await p.setViewportSize({ width: 1280, height: 800 });
      await shot("spread");
      await p.setViewportSize({ width: 390, height: 844 });
    }
    if (i === 2) {
      await p.locator(".renderer canvas").waitFor();
      await shot("lily");
      await click("Let me read you");
      await shot("book");
      await click("Forward a page");
      await click("Originals");
      await click("Back to book");
      await click("Close");
    }
    if (i === 8) {
      await click("Roblox");
      await click("Next photo");
      await click("Flip Polaroid");
      await click("A hug");
      await p.locator(".renderer canvas").waitFor();
      await shot("hug");
    }
    if (i === 10) {
      await click("Classroom");
      await p.locator(".renderer canvas").waitFor();
    }
    if (i === 13) {
      await click("Break the seal");
      await shot("letter");
      await click("Close");
    }
    if (i === 15) {
      await click("Fold the page");
      await click("Let it fly");
    }
    if (i === 17) {
      await p.locator(".clock").waitFor();
      await click("Preview midnight");
      await click("Return to real time");
      await p.evaluate(() => sessionStorage.setItem("jump", 1801000));
      await click("Your letter");
      continue;
    }
    if (i === 18) {
      await click("Open your letter");
      await shot("final");
      break;
    }
    await click("Next");
  }
  console.log(
    await p.evaluate(() => [
      document.querySelector("audio").currentTime,
      document.querySelector("audio").paused,
    ]),
  );
  await p.reload();
  await click("Happy 2027");
  await click("Your letter");
  await p.locator(".c18").waitFor();
  console.log("Midnight rollover and post-midnight visit passed");
  await b.close();
})().catch((e) => {
  console.log(e);
  process.exit(1);
});
