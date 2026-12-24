module.exports = {
  data: { permalink: function () { this.highlight("yaml", "a: 1"); return "/a/"; } },
  render: () => "a",
};
