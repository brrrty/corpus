import fs from "node:fs";
import path from "node:path";
const used = fs.readdirSync("src/g", { recursive: true }).filter((f) => f.endsWith(".md")).map((f) => path.join("src/g", f));
let memo, uniq;
const inGalleries = (c) => (memo ??= c.getFilteredByGlob(used));
const unique = (c) => {
  if (uniq) return uniq;
  const seen = [];
  uniq = inGalleries(c)
    .sort((a) => (a.page.filePathStem.match("/travels/") ? -1 : 1))
    .filter((i) => (seen.includes(i.page.fileSlug) ? false : (seen.push(i.page.fileSlug), true)));
  return uniq;
};
export default function (c) {
  c.addCollection("first", (col) => unique(col).slice(0, 3));
  c.addCollection("uniq", (col) => unique(col));
  c.on("eleventy.after", () => {});
  return { dir: { input: "src", output: "_site" } };
}
