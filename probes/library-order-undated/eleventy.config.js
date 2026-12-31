// Which pages the site's own markdown-it had rendered before each page, in 21 builds: the first
// one, then 20 more into _site/again<n>.
const { execFileSync } = require("node:child_process");
const highlight = require("@11ty/eleventy-plugin-syntaxhighlight");
const markdownIt = require("markdown-it");
module.exports = function (c) {
  c.addPlugin(highlight);
  const lib = markdownIt({ html: true });
  const render = lib.render;
  const before = [];
  lib.render = function (source, env) {
    const html = render.call(this, source, env);
    const name = env.page.inputPath;
    const out = `${html}<!-- after ${before.join(" ")} -->\n`;
    before.push(name);
    return out;
  };
  c.setLibrary("md", lib);
  if (!process.env.INNER) {
    c.on("eleventy.after", () => {
      for (let n = 1; n <= 20; n++) {
        execFileSync(process.execPath, [process.argv[1], `--output=_site/again${n}`, "--quiet"], { env: { ...process.env, INNER: "1" } });
      }
    });
  }
  return { dir: { input: "src" } };
};
