module.exports = (c) => {
  c.addBundle("css", { toFileDirectory: "dist", bundleHtmlContentFromSelector: "style" });
  c.addBundle("js", { toFileDirectory: "dist", bundleHtmlContentFromSelector: "script" });
  return { dir: { input: ".", output: "_site" } };
};
