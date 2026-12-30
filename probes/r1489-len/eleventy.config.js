module.exports = (c) => {
  c.addTransform("len", (h) => h.replace("<p>", "<p>" + h.length + " "));
  c.addBundle("css", { bundleHtmlContentFromSelector: "style" });
};
