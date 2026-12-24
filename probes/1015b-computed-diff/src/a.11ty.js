module.exports = {
  data: { eleventyComputed: { shown: function () { return this.highlight("diff", "+a"); } } },
  render: (d) => d.shown,
};
