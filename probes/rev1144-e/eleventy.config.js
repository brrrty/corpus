module.exports = (c) => {
  const mark = (name) => (h) => h.replace("<p>", "<p>" + name + (h.includes("a{}") ? ":in " : ":out "));
  c.addPlugin((c) => { c.addTransform("queued", mark("queued")); });
  c.addTransform("own", mark("own"));
  c.addBundle("css", { bundleHtmlContentFromSelector: "style" });
};
