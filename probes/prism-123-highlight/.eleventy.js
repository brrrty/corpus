// What plugin 2.0.3 with Prism 1.23.0 writes (the site in src/), and, under
// _site/prism/, that release's grammars and highlights for Brrrty's tests.
const { execFileSync } = require("child_process");
const fs = require("fs");
const syntaxHighlight = require("@11ty/eleventy-plugin-syntaxhighlight");

function generate() {
  const env = { ...process.env, BRRRTY_PRISM: "1.23.0" };
  const node = (...args) => execFileSync(process.execPath, args, { env, stdio: "inherit" });
  fs.mkdirSync("_site/prism", { recursive: true });
  execFileSync("git", ["clone", "-q", "--depth", "1", "--branch", "v1.23.0", "https://github.com/PrismJS/prism", "prism-src"]);
  node("tools/gen-highlight-probes.cjs", `${process.cwd()}/node_modules`, "fixtures", "prism-src/tests/languages", "_site/prism/highlight");
  node("tools/fuzz.cjs", "_site/prism/fuzz.jsonl");
  node("tools/gen-grammars.cjs", `${process.cwd()}/node_modules`, "_site/prism/prism.json");
}

module.exports = function (config) {
  generate();
  config.addPlugin(syntaxHighlight);
  return {
    dir: { input: "src", output: "_site" },
    templateFormats: ["njk", "md"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
};
