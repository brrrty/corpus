module.exports = (c) => {
  c.addFilter("marks", (l) => l.map((p) => p.data.mark || "").join());
  c.addFilter("m", (l) => { if (l) l[0].data.layout = "two.njk"; return "k"; });
  return { dir: { input: "src" } };
};
