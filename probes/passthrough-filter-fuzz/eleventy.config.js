// Runs many globs against many paths through the matcher of the copy library
// this 11ty installed, and writes the answers for Brrrty to be compared with.
const fs = require("node:fs");
const { createRequire } = require("node:module");
const req = createRequire(fs.realpathSync(process.argv[1]));
const copy = req.resolve("@11ty/recursive-copy");
const maximatch = createRequire(copy)("./lib/maximatch.js");

let seed = 977;
const rnd = (n) => {
  seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff;
  return (seed >>> 8) % n;
};
const pick = (a) => a[rnd(a.length)];
const gen = (parts, max) => Array.from({ length: 1 + rnd(max) }, () => pick(parts)).join("");
const globParts = ["a", "b", ".", "-", "é", "😀", "*", "*", "**", "**/", "/**/", "/**", "/", "/", "//", "?", "[ab]", "[!a]", "[^b-]", "[a-c]", "[!é]", "[*-.]", "[", "]", "!", "^", "+", "@", "$", "|", "{a,b}", "{,b/}", "{*,b}", ",", "}", "{"];
const pathParts = ["a", "b", "c", ".a", "-", "é", "😀", "/", "/", "/", "]", "[", "!", "+", "$", "|", "^", "a.b", ","];
const paths = new Set(["", "a", "a/b", "a/b/c", "b/a", ".a", "a/a/a", "a/b/a/b"]);
while (paths.size < 220) {
  const p = gen(pathParts, 7).split("/").filter((n) => n && n !== "." && n !== "..").join("/");
  if (p) paths.add(p);
}
const list = [...paths];
const globs = new Set(["**", "**/a/**", "a/**/b", "**/b/**/a", "!**", ""]);
while (globs.size < 12000) globs.add(gen(globParts, 7));
const rows = [...globs].map((g) => {
  const filter = g.startsWith("!") ? ["**", g] : [g];
  let hits;
  try {
    hits = list.flatMap((p, i) => (maximatch(p, filter, { dot: true, junk: false }).length ? [i] : []));
  } catch (e) {
    hits = String(e);
  }
  return { filter, hits };
});
fs.mkdirSync("_site", { recursive: true });
fs.writeFileSync("_site/fuzz.json", JSON.stringify({ lib: createRequire(copy)("./package.json").version, paths: list, rows }));

module.exports = () => ({ dir: { input: "src" } });
