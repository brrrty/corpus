const fs = require("node:fs");
const path = require("node:path");
module.exports = function (eleventyConfig) {
  fs.mkdirSync("real"); fs.symlinkSync("real", "link");
  eleventyConfig.on("eleventy.after", ({ directories, dir, results }) => {
    console.log("cwd", process.cwd());
    console.log("directories.output", directories.output, "dir.output", dir.output);
    for (const r of results) console.log("outputPath", r.outputPath, "content", r.content.trim());
  });
  return { dir: { input: "src", output: path.join(__dirname, "link", "out") } };
};
