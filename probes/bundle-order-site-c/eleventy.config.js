module.exports = (c) => {
  c.addBundle("css", { bundleHtmlContentFromSelector: "style" });
  c.addBundle("js", { bundleHtmlContentFromSelector: "script" });
  return { dir: { input: ".", output: "_site" } };
};
