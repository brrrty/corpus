module.exports = (c) => {
  const mark = (name) => (h) => h.replace("<p>", "<p>" + name + (h.includes("<b>") ? ":in " : ":out "));
  c.addPlugin((c) => { c.addPlugin((c) => { c.addTransform("nested", mark("nested")); }); c.addTransform("outer", mark("outer")); }, { immediate: true });
  c.addPlugin((c) => { c.addBundle("svg", { hoist: false, delayed: true }); c.addTransform("direct", mark("directAgain")); });
  c.on("eleventy.config", () => { c.addTransform("late", mark("late")); });
  c.addTransform("direct", mark("direct"));
};
