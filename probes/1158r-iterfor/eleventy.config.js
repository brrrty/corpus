module.exports = (c) => {
  c.addAsyncFilter("later", async (v) => { await null; return "L" + v; });
  c.addAsyncShortcode("fetch", async (v) => { await null; return "F" + v; });
  c.addPairedShortcode("wrap", (body, a) => "<" + a + ">" + body + "</" + a + ">");
  c.addFilter("asSet", (v) => new Set(v));
  c.addFilter("asMap", (v) => new Map(v));
  c.addGlobalData("xs", ["b", "a", "c"]);
  c.addGlobalData("rows", [{ n: "p", kids: [1, 2], show: true }, { n: "q", kids: [], show: false }, { n: "<r>", kids: [3], show: true }]);
  c.addGlobalData("obj", { m: 1, n: 2 });
  c.addGlobalData("trip", [[1, 2, 3], [4, 5, 6]]);
};
