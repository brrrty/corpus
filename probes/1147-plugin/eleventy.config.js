module.exports = (c) => {
  const mark = (name) => (h) => h.replace("<p>", "<p>" + name + (h.includes("a{}") ? ":in " : ":out "));
  c.addBundle("css", { bundleHtmlContentFromSelector: "style" });
  c.addPlugin((c) => { c.addTransform("queued", mark("queued")); });
  c.addPlugin((c) => { c.addTransform("immediate", mark("immediate")); }, { immediate: true });
};
