module.exports = (c) => {
  const add = c.addTransform.bind(c);
  const filter = c.addFilter.bind(c);
  filter("uni", () => "early");
  c.on("eleventy.config", () => { add("late", (h) => h + "[late]"); filter("uni", () => "late"); });
};
