module.exports = (c) => {
  c.addPlugin(require("@11ty/eleventy").EleventyRenderPlugin);
  return { dir: { input: "src" } };
};
