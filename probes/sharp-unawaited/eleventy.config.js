// The handler doesn't wait for sharp: does 11ty's process live until both files are there and whole?
const fs = require("node:fs");
const sharp = require("sharp");
const noise = () => sharp({ create: { width: 3000, height: 3000, channels: 3, background: "red", noise: { type: "gaussian", mean: 128, sigma: 40 } } });
module.exports = (c) => {
  c.on("eleventy.after", () => {
    noise().png({ compressionLevel: 9 }).toFile("_site/file.png");
    noise().png({ compressionLevel: 9 }).toBuffer().then((b) => fs.writeFile("_site/buffer.png", b, () => fs.writeFileSync("_site/sizes.txt", `${b.length} ${fs.statSync("_site/buffer.png").size}\n`)));
    fs.writeFileSync("_site/after.txt", `file there as the handler returns: ${fs.existsSync("_site/file.png")}\n`);
  });
  return { dir: { input: "src" } };
};
