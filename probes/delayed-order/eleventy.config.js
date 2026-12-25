module.exports = (c) => {
  const mark = (name) => (h) => h.replace("<p>", "<p>" + name + (h.includes("<b>") ? ":in " : ":out "));
  c.addPlugin((c) => { c.addTransform("queued", mark("queued")); c.addTransform("shared", mark("sharedPlugin")); });
  c.addPlugin((c) => { c.addTransform("immediate", mark("immediate")); }, { immediate: true });
  c.addBundle("svg", { hoist: false, delayed: true });
  c.addTransform("direct", mark("direct"));
  c.addTransform("shared", mark("sharedConfig"));
  c.on("eleventy.before", () => {});
};
