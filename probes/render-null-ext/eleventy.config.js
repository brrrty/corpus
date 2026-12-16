const { EleventyRenderPlugin } = require("@11ty/eleventy");
module.exports = function (c) {
  c.addPlugin(EleventyRenderPlugin);
  c.addBundle("css", { toFileDirectory: "bundle" });
  c.addTemplateFormats("css2");
  c.addExtension("css2", {
    outputFileExtension: "css",
    useLayouts: false,
    compile: function (inputContent) {
      if (inputContent.includes("NULLCOMPILE")) return null;
      if (inputContent.includes("NULLFN")) return async () => null;
      if (!inputContent.trim()) return;
      return async () => inputContent.toUpperCase();
    },
  });
  c.addShortcode("nothing", () => undefined);
  c.addShortcode("nul", () => null);
  return { dir: { input: "src", output: "_site" } };
};
