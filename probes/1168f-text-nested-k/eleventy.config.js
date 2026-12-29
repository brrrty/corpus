module.exports = (c) => {
  c.addFilter("marks", (l) => l.map((p) => p.data.mark || "").join());
  c.addFilter("markAll", (l) => { l[0].data.o.mark = 'new'; return 'k'; });
  return { dir: { input: "src" } };
};
