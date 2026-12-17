module.exports = (c) => {
  c.addBundle("css", { bundleHtmlContentFromSelector: "style" });
  c.addBundle("js");
  c.addTransform("seen", (content) => content + "\n" + content.replace(/</g, "&lt;"));
  return { dir: { input: ".", output: "_site" } };
};
