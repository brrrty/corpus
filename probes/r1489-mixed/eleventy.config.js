module.exports = (c) => {
  const mark = (n) => (h) => h.replace("<p>", "<p>" + n + (h.includes("a{}") ? ":in " : ":out "));
  const see = (n) => (h) => h.replace("<b>", "<b>" + n + (h.includes("let j") ? ":in " : ":out "));
  c.addPlugin((c) => { c.addTransform("queued", mark("queued")); }); c.addTransform("own", mark("own"));
  c.addTransform("seejs", see("js"));
  c.addBundle("css", { bundleHtmlContentFromSelector: "style" });
  c.addBundle("js");
};
