module.exports = (c) => {
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  
  return { dir: { input: "src" } };
};
