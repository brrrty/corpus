let done = false;
module.exports = function (eleventyConfig) {
  eleventyConfig.addFilter("up", (s) => {
    if (!done) {
      done = true;
      require("adder")();
    }
    return String(s).toUpperCase();
  });
  eleventyConfig.addTemplateFormats("foo"); eleventyConfig.addExtension("foo", { compile: (s) => (data) => { if (s.includes("ADD")) require("adder")(); return String(new Function("return " + s.trim().split("\n")[0])()); } });
  return { dir: { input: "src", includes: "_includes" } };
};
