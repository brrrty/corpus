module.exports = (c) => {
  c.addPlugin(require("@11ty/eleventy").RenderPlugin);
  return { dir: { input: "src" } };
};
