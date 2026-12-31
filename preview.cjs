const http = require("http"),
  fs = require("fs"),
  path = require("path");
const base = path.resolve("build");
http
  .createServer((req, res) => {
    const file = path.resolve(
      base,
      "." +
        new URL(req.url, "http://localhost").pathname.replace(
          /^\/$/,
          "/index.html",
        ),
    );
    if (
      !file.startsWith(base + path.sep) ||
      !fs.existsSync(file) ||
      !fs.statSync(file).isFile()
    ) {
      res.writeHead(404).end();
      return;
    }
    res.setHeader(
      "Content-Type",
      {
        html: "text/html",
        js: "application/javascript",
        css: "text/css",
        mp3: "audio/mpeg",
        jpg: "image/jpeg",
        png: "image/png",
        woff2: "font/woff2",
      }[file.split(".").pop()] || "application/octet-stream",
    );
    fs.createReadStream(file).pipe(res);
  })
  .listen(4287, "127.0.0.1");
