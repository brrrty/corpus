const { EleventyRenderPlugin: RenderPlugin } = require("@11ty/eleventy");
module.exports = (c) => {
  c.addPlugin(RenderPlugin);
  c.addPlugin((c) => { c.addFilter("renderContent", (s) => `SYNC:${s}`); });
  return { dir: { input: "src" } };
};
