module.exports = (c) => {
  c.addFilter("marks", (l) => l.map((p) => p.data.mark || "").join());
  c.addFilter("m", function (x) { const l = this.ctx.collections.post; if (l) l[0].data.mark = "new"; return "k"; });
  return { dir: { input: "src" } };
};
