let done = false;
module.exports = function (eleventyConfig) {
  eleventyConfig.addFilter("up", (s) => String(s).toUpperCase());
  eleventyConfig.addFilter("tail", (a) => (a.lastItem ? a.lastItem() : "none"));
  eleventyConfig.addTemplateFormats("scss");
  eleventyConfig.addExtension("scss", {
    outputFileExtension: "css",
    compile(content) {
      return () => {
        if (!done) {
          done = true;
          Object.defineProperty(Array.prototype, "lastItem", { value: function () { return this[this.length - 1]; }, enumerable: false, writable: true, configurable: true });
        }
        return content.toUpperCase();
      };
    },
  });
  return { dir: { input: "src", includes: "_includes" } };
};
