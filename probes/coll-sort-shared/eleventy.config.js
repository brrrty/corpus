// Collections sharing one getFilteredByGlob list, sorted or reversed in place by a later one.
const t = (l) => l.map((p) => p.data.title).join("");
module.exports = function (c) {
  let memo, rev, nest;
  const get = (col) => (memo ??= col.getFilteredByGlob("src/p/*.md"));
  const log = [];
  c.addCollection("a", (col) => { log.push("a"); return get(col); });
  c.addCollection("b", (col) => { log.push("b"); return get(col).sort((x) => (x.data.title === "B" ? -1 : 1)).filter((p) => p.data.title !== "C"); });
  // Sees the order `b` left, and sorts again with a comparator that isn't consistent.
  c.addCollection("c", (col) => { log.push("c"); return get(col).slice(); });
  c.addCollection("d", (col) => { log.push("d"); return (rev ??= col.getFilteredByGlob("src/p/*.md")); });
  c.addCollection("e", (col) => { log.push("e"); return rev.reverse(); });
  c.addCollection("f", (col) => { log.push("f"); return { list: (nest ??= col.getFilteredByGlob("src/p/*.md")) }; });
  c.addCollection("g", (col) => { log.push("g"); nest.sort((x, y) => (x.data.title < y.data.title ? 1 : -1)); return nest.slice(0, 1); });
  c.addFilter("t", t);
  c.addFilter("same", (x, y) => x === y);
  c.addGlobalData("order", () => () => log.join(""));
  return { dir: { input: "src" } };
};
