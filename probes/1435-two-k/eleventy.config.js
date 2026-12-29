module.exports = (c) => {
  c.addFilter("marks", (l) => l.map((p) => p.data.mark || "").join());
  c.addFilter("m", (l) => { if (l) l[0].data.mark = "new"; return "k"; });
  c.addFilter("m2", (l) => { if (l) l[1].data.mark = "new2"; return "k"; });
  return { dir: { input: "src" } };
};
