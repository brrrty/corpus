const { spawnSync } = require("child_process");
const fs = require("fs");
module.exports = function () {
  const code = 'echo "a" && ls\n';
  const js = "try { a } catch (e) {} finally { }\nconst r = /a[b]+/g;\n";
  const cases = ["sh", "text", "plain", "plaintext", "txt", "njk", "nunjucks", "diff", "diff-js", "markdown", "none", "yml", "svg", "mathml", "webmanifest", "extend", "nosuch", "JS", "js/0", "bash/1,2", "text/1", "nosuch/1"].map((l) => [[l], code]);
  cases.push([["regex", "js"], js], [["js", "regex", "js"], js], [["markup", "xml", "html"], '<a b="c">d</a>\n<![CDATA[x]]>\n']);
  fs.mkdirSync("_site", { recursive: true });
  fs.writeFileSync("_site/langs.jsonl", cases.map((c) => {
    const r = spawnSync(process.execPath, ["one.cjs", JSON.stringify(c)], { encoding: "utf8" });
    return JSON.stringify({ langs: c[0], out: r.stdout, err: r.stderr.slice(0, 300) });
  }).join("\n"));
  return { dir: { input: "src" } };
};
