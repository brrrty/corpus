let done = false;
module.exports = function (eleventyConfig) {
  eleventyConfig.addFilter("up", (s) => {
    if (!done) {
      done = true;
      require("adder")();
    }
    return String(s).toUpperCase();
  });
  eleventyConfig.addTemplateFormats("foo"); eleventyConfig.addExtension("foo", { compile: (s) => () => new Function("return typeof [1]." + s.split("]")[1])() });
  return { dir: { input: "src", includes: "_includes" } };
};
