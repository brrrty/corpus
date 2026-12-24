import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

// An ES module config that imports 11ty and wraps `write` while it loads.
const { default: Eleventy } = await import(pathToFileURL(path.join(path.dirname(process.argv[1]), "src/Eleventy.js")).href);
const original = Eleventy.prototype.write;
Eleventy.prototype.write = async function () {
  fs.mkdirSync(this.outputDir, { recursive: true });
  fs.writeFileSync(path.join(this.outputDir, "note.txt"), `${this.inputDir} ${this.outputDir}\n`);
  return original.apply(this, arguments);
};
export default () => ({ dir: { input: "src" } });
