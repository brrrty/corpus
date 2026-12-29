module.exports = (c) => {
  c.addFilter("marks", (l) => l.map((p) => p.data.mark || "").join());
  c.addFilter("m", (t) => { if (t) t.push("new"); return "k"; });
  return { dir: { input: "src" } };
};
