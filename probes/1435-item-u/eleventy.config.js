module.exports = (c) => {
  c.addFilter("marks", (l) => l.map((p) => p.data.mark || "").join());
  c.addFilter("m", (p) => { if (p) p.data.mark = "new"; return "k"; });
  return { dir: { input: "src" } };
};
