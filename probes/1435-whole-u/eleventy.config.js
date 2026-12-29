module.exports = (c) => {
  c.addFilter("marks", (l) => l.map((p) => p.data.mark || "").join());
  c.addFilter("m", (cs) => { if (cs.post) cs.post[0].data.mark = "new"; return "k"; });
  return { dir: { input: "src" } };
};
