module.exports = (c) => {
  const mark = (n) => (h) => h.replace("<p>", "<p>" + n + (h.includes("/b/") ? ":in " : ":out "));
  c.addPlugin((c) => { c.addTransform("queued", mark("queued")); }); c.addTransform("own", mark("own"));
  c.addBundle("css", { bundleHtmlContentFromSelector: "style", toFileDirectory: "b", delayed: false });
};
