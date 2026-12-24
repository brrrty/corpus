const fs = require("fs");
const path = require("path");

// Work a `write` wrapper does after the original: does it see the built pages?
module.exports = () => {
  setImmediate(() => {
    const found = require(require.resolve("@11ty/eleventy", { paths: [path.dirname(process.argv[1])] }));
    const Eleventy = found.default || found;
    const original = Eleventy.prototype.write;
    Eleventy.prototype.write = async function () {
      const r = await original.apply(this, arguments);
      const page = path.join(this.outputDir, "index.html");
      fs.writeFileSync(path.join(this.outputDir, "after.txt"), `${fs.existsSync(page)} ${Array.isArray(r)} ${r && r.length}\n`);
      return r;
    };
  });
  return { dir: { input: "src" }, dataTemplateEngine: "njk" };
};
