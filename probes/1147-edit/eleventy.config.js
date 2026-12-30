module.exports = (c) => {
  c.addBundle("css", { bundleHtmlContentFromSelector: "style" });
  c.addTransform("edit", (s) => s.replace("x", "y").replace("red", "blue"));
};
