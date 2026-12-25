exports.data = {
  eleventyComputed: {
    link: function () { return this.locale_url("/about/"); },
    base: function () { return this.htmlBaseUrl("x", "https://x.org/"); },
  },
};
exports.render = function (d) {
  return `computed: ${d.link} ${d.base}\nrender: ${this.locale_url("/about/")} ${this.htmlBaseUrl("x", "https://x.org/")}\n`;
};
