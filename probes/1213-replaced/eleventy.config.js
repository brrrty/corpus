module.exports = function (c) {
  c.addShortcode("r", function () { return "old" + typeof this.ctx; });
  c.addShortcode("r", function () { return "new"; });
  c.addShortcode("canvas", function () { return `<script>const ctx = this.getContext("2d")</script>${this.page.url}`; });
  c.addFilter("up", function (v) { return v + typeof this.ctx + this.page.url; });
  return { dir: { input: "src", output: "_site" } };
};
