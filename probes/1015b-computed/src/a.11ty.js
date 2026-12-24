module.exports = {
  data: { eleventyComputed: { shown: function () { return this.highlight("yaml", "a: 1"); } } },
  render: (d) => d.shown,
};
