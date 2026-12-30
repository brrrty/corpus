// The handler doesn't wait for sharp's `metadata()` or `stats()`: does 11ty's process live until what follows them is written?
const fs = require("node:fs");
const sharp = require("sharp");
const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");
module.exports = (c) => {
  c.on("eleventy.after", () => {
    sharp(png).metadata().then((m) => fs.writeFile("_site/metadata.txt", `${m.format} ${m.width}\n`, () => {}));
    sharp(png).stats().then((s) => fs.writeFile("_site/stats.txt", `${s.channels.length}\n`, () => {}));
  });
  return { dir: { input: "src" } };
};
