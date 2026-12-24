const path = require("path");
const fs = require("fs");

module.exports = (config) => {
  config.on("beforeBuild", () => console.log("probe: beforeBuild"));
  setImmediate(() => {
    const found = require(require.resolve("@11ty/eleventy", { paths: [path.dirname(process.argv[1])] }));
    const Eleventy = found.default || found;
    const original = Eleventy.prototype.write;
    console.log("probe: original", String(original).split("\n")[0]);
    Eleventy.prototype.write = async function patched() {
      console.log("probe: patched write", JSON.stringify({
        inputDir: this.inputDir,
        outputDir: this.outputDir,
        isDryRun: this.isDryRun,
      }));
      return await original.apply(this, arguments);
    };
  });
  return { dir: { input: "./src/", output: "dist" } };
};
