module.exports = (c) => {
  c.addTransform("seen", (content) => content + "\n" + content.replace(/</g, "&lt;"));
  c.addBundle("css", { bundleHtmlContentFromSelector: "style" });
  c.addBundle("js");
  return { dir: { input: ".", output: "_site" } };
};
