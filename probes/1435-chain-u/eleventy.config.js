module.exports = (c) => {
  c.addFilter("marks", (l) => l.map((p) => p.data.mark || "").join());
  c.addFilter("m", (l) => { if (l) l[0].data.mark = "new"; return "k"; });
  c.addFilter("n", (s) => s + "!");
  c.addFilter("same", (l) => l);
  return { dir: { input: "src" } };
};
