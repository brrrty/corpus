module.exports = {
  data: { eleventyComputed: { shown: function () { return this.highlight("yaml", "a: 1"); } } },
  render: function (d) { return this.highlight("markdown", "---\ntitle: x\n---\n# Hi") + d.shown; },
};
