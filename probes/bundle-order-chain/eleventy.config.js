module.exports = (c) => {
  c.addBundle("css", { bundleHtmlContentFromSelector: "style" });
  return { dir: { input: ".", output: "_site" } };
};
