exports.data = {
  eleventyComputed: {
    base: function () { return this.htmlBaseUrl("x", "https://x.org/"); },
  },
};
exports.render = function (d) {
  return `computed: ${d.base}\nrender: ${this.locale_url("/about/")} ${this.htmlBaseUrl("x", "https://x.org/")}\n`;
};
