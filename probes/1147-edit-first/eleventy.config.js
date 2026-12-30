module.exports = (c) => {
  c.addTransform("edit", (s) => s.replace("x", "y").replace("red", "blue"));
  c.addBundle("css", { bundleHtmlContentFromSelector: "style" });
};
