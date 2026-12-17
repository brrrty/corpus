// Adds stderr logging to eleventy-plugin-pack11ty's _11ty/assets.js so a diagnostic
// run shows which scss files Brrrty asks the extension about, and what comes back.
import fs from "node:fs";
const file = process.argv[2];
let s = fs.readFileSync(file, "utf8");
s = s.replace(
  'compile: async function (inputContent, inputPath) {',
  'compile: async function (inputContent, inputPath) {\n\t\t\tconsole.error("DIAG scss compile", inputPath, typeof inputContent, inputContent && inputContent.length);',
);
s = s.replace(
  'permalink: (contents, normalizedPath) => {',
  'permalink: (contents, normalizedPath) => {\n\t\t\t\tconsole.error("DIAG scss permalink", JSON.stringify(contents), normalizedPath);',
);
s = s.replace(
  'this.addDependencies(normalizedPath, sassResult.loadedUrls);',
  'console.error("DIAG scss compiled", normalizedPath, !!sassResult);\n\t\t\tthis.addDependencies(normalizedPath, sassResult.loadedUrls);',
);
s = s.replace(
  'return async (data) => {\n\t\t\t\tif (data.eleventy.env.runMode === "build") {',
  'return async (data) => {\n\t\t\t\tconsole.error("DIAG scss render", normalizedPath, data && data.eleventy && data.eleventy.env && data.eleventy.env.runMode, "permalink=" + JSON.stringify(data && data.permalink), "page=" + JSON.stringify(data && data.page && {i: data.page.inputPath, u: data.page.url, o: data.page.outputPath}), "keys=" + Object.keys(data || {}).join(","));\n\t\t\t\tif (data.eleventy.env.runMode === "build") {',
);
s = s.replace(
  "compile: async (inputContent, inputPath) => {",
  "compile: async (inputContent, inputPath) => {\n\t\t\tif (/11tydata/.test(inputPath)) console.error(\"DIAG js compile\", inputPath, typeof inputContent, inputContent && inputContent.length);",
);
fs.writeFileSync(file, s);
console.log("patched", (s.match(/DIAG/g) || []).length, "places");
