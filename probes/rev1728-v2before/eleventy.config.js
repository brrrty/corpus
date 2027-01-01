const { EleventyRenderPlugin: RenderPlugin } = require("@11ty/eleventy");
module.exports = (c) => {
  c.addFilter("renderContent", (s) => `SYNC:${s}`);
  c.addPlugin(RenderPlugin);
  return { dir: { input: "src" } };
};
