module.exports = (c) => {
  c.addFilter("uni", () => "early");
  c.on("eleventy.before", () => { c.addFilter("uni", () => "late"); c.addCollection("bc", () => [1, 2]); c.addTransform("t", (h) => h + "[late]"); });
  c.on("eleventy.config", () => {
  });
};
