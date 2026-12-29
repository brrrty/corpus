module.exports = (c) => {
  c.addFilter("marks", (l) => l.map((p) => p.data.mark || "").join());
  c.addFilter("markAll", (d) => { d.mark = 'new'; return 'k'; });
  return { dir: { input: "src" } };
};
