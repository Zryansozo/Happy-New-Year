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

  const assert = require("node:assert/strict");
  const { poems } = await import("./src/Writings.js");
  await p.evaluate(() => {
    localStorage.setItem("lilies-opened", "true");
    localStorage.setItem("lilies-calm", "true");
  });
  await p.reload();
  await click("Poetry");
  await p.locator(".c16 .list button").first().click();
  await p.waitForSelector(".lines:not(.measure)");
  for (const width of [1280, 390]) {
    await p.setViewportSize({ width, height: 800 });
    for (let i = 0; i < poems.length; i++) {
      const text = poems[i][2];
      await p.selectOption(".reader select", String(i));
      await p.waitForFunction(
        (t) =>
          document
            .querySelector(".lines:not(.measure)")
            .textContent.startsWith(t),
        text.slice(0, 20),
      );
      const result = await p.evaluate(async () => {
        let out = "";
        for (let n = 0; n < 90; n++) {
          let pages = [...document.querySelectorAll(".lines:not(.measure)")];
          for (let page of pages) {
            if (page.scrollHeight > page.clientHeight + 2)
              throw Error(
                "overflow " + page.scrollHeight + " " + page.clientHeight,
              );
            out += page.textContent;
          }
          let btn = document.querySelector('[aria-label="Forward a page"]');
          if (!btn) break;
          btn.click();
          await new Promise((r) =>
            requestAnimationFrame(() => requestAnimationFrame(r)),
          );
        }
        return out;
      });
      assert.equal(
        result === text,
        true,
        "Work " + i + " " + result.length + " / " + text.length,
      );
    }
    console.log("All " + poems.length + " entries fully readable at " + width);
  }
  await b.close();
})().catch((e) => {
  console.log(e);
  process.exit(1);
});
