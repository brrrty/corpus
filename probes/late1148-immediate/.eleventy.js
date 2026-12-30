module.exports = (c) => {
  c.on("eleventy.config", () => {
    c.addPlugin((p) => { p.addCollection("a", () => [1, 2]); p.addTransform("t", (h) => h + "[t]"); }, { immediate: true });
    c.addPlugin((p) => { p.addCollection("q", () => [1, 2]); });
  });
};
