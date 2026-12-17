const { eleventyImageTransformPlugin } = require("@11ty/eleventy-img");
module.exports = function (c) {
  c.addTemplateFormats("js");
  c.addExtension("js", {
    outputFileExtension: "js", read: true, useLayouts: false,
    compile: async (content, path) => { if (!path.includes("src/assets/js")) return; return async () => "X"; },
  });
  c.addPlugin(eleventyImageTransformPlugin, { formats: ["jpeg"], widths: [640] });
  c.addGlobalData("eleventyComputed.permalink", () => (data) => {
    const s = data.page.filePathStem; console.log("PL", data.page.inputPath, s);
    if (s.startsWith("/a/") || s.startsWith("/c/")) return `/p${s}/index.html`;
    return `${s.replace(/\/index$/, "")}/index.html`;
  });
  return { dir: { input: "src", output: "_site" } };
};
