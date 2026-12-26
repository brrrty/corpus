module.exports = (c) => {
  const mark = (name) => (h) => h.replace("<p>", "<p>" + name + (h.includes("<b>") ? ":in" : ":out") + (h.includes("a{}") ? ":css " : ":nocss "));
  c.addPlugin((c) => { c.addTransform("p1", mark("p1")); });
  c.addPlugin(async (c) => { await null; c.addTransform("p2", mark("p2")); });
  c.addTransform("own", mark("own"));
  c.addBundle("svg", { hoist: false, delayed: true });
  c.addBundle("css", { bundleHtmlContentFromSelector: "style" });
};
