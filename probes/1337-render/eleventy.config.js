module.exports = function (eleventyConfig) {
  eleventyConfig.addTemplateFormats("up");
  eleventyConfig.addFilter("render", () => "the filter's");
  eleventyConfig.addExtension("up", {
    compile: (text) => function () { return `${text.trim().toUpperCase()} ${Object.keys(this).join()}`; },
  });
  return { dir: { input: "src", output: "_site" } };
};
