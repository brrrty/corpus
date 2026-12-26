module.exports = (c) => {
  c.on("eleventy.config", () => { c.addTransform("late", (h) => h.replace("<p>", "<p>late ")); });
};
