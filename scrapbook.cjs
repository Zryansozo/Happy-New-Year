// Export only the privacy-masked scrapbook frames. Never serve the source directory.
const { chromium } = require("playwright-core"),
  fs = require("fs");
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  const p = await b.newPage({ viewport: { width: 1206, height: 838 } });
  const frames = [
    [
      "90107",
      325,
      196,
      [
        [749, 290, 240, 62, "Salon day"],
        [725, 363, 84, 46, "♡"],
        [495, 380, 52, 49, "♡"],
      ],
    ],
    [
      "34FD",
      332,
      180,
      [
        [734, 304, 215, 60, "Two chairs"],
        [719, 380, 75, 39, "♡"],
        [484, 399, 57, 44, "♡"],
      ],
    ],
    [
      "3D2B",
      229,
      231,
      [
        [360, 312, 229, 65, "Snow day"],
        [330, 383, 84, 42, "♡"],
        [494, 486, 151, 40, "✧  ♡  ✧"],
      ],
    ],
  ];
  const dir = process.argv[2];
  for (let [prefix, x, y, masks] of frames) {
    const photo = fs.readFileSync(
      dir + "/" + fs.readdirSync(dir).find((n) => n.startsWith(prefix)),
    );
    await p.setContent(
      '<body style="margin:0"><img src="data:image/jpeg;base64,' +
        photo.toString("base64") +
        '">' +
        masks
          .map(
            ([l, t, w, h, s]) =>
              '<div style="position:absolute;display:grid;place-items:center;background:#ffdfed;color:#893758;border-radius:17px;font:italic 27px Georgia;left:' +
              l +
              "px;top:" +
              t +
              "px;width:" +
              w +
              "px;height:" +
              h +
              'px">' +
              s +
              "</div>",
          )
          .join(""),
    );
    await p.screenshot({
      path: "public/" + prefix + ".jpg",
      quality: 93,
      clip: { x, y, width: 695, height: 495 },
    });
  }
  await b.close();
})();
