const { eleventyImageTransformPlugin } = require("@11ty/eleventy-img");
module.exports = function (c) {
  c.addTemplateFormats("js");
  c.addExtension("js", {
    outputFileExtension: "js", read: true, useLayouts: false,
    compile: async (content, path) => { if (!path.includes("src/assets/js")) return; return async () => "X"; },
  });
  c.addPlugin(eleventyImageTransformPlugin, { formats: ["jpeg"], widths: [640] });
  return { dir: { input: "src", output: "_site" } };
};
