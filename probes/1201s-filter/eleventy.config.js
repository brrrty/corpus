let done = false;
module.exports = function (eleventyConfig) {
  eleventyConfig.addFilter("tail", (a) => (a.lastItem ? a.lastItem() : "none"));
  eleventyConfig.addFilter("up", (s) => {
    if (!done) {
      done = true;
      Object.defineProperty(Array.prototype, "lastItem", { value: function () { return this[this.length - 1]; }, enumerable: false, writable: true, configurable: true });
    }
    return String(s).toUpperCase();
  });
  return { dir: { input: "src", includes: "_includes" } };
};
