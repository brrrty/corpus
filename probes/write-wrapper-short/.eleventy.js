const fs = require("fs");
const path = require("path");

// A wrapper written as an `async write()` method, like the original.
module.exports = () => {
  setImmediate(() => {
    const found = require(require.resolve("@11ty/eleventy", { paths: [path.dirname(process.argv[1])] }));
    const Eleventy = found.default || found;
    const original = Eleventy.prototype.write;
    Object.assign(Eleventy.prototype, {
      async write() {
        fs.mkdirSync(this.outputDir, { recursive: true });
        fs.writeFileSync(path.join(this.outputDir, "note.txt"), "x\n");
        return original.apply(this, arguments);
      },
    });
  });
  return { dir: { input: "src" } };
};
