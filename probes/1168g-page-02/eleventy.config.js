module.exports = (c) => {
  c.addFilter("up", (l) => l.sort().join());
  c.addFilter("push9", (l) => { l.push(9); return ""; });
  c.addFilter("aMap", () => new Map([[1, 2]]));
  c.addShortcode("sorts", (l) => { l.push(9); return ""; });
  c.addPairedShortcode("around", (text) => text);
  return { dir: { input: "src" } };
};
