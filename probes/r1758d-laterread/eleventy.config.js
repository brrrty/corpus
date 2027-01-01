module.exports = function (c) {
  c.addFilter("init", function () { this.v = this.ctx; return ""; }); c.addFilter("sc", function () { return this.v.who + Object.keys(this.v).includes("zed") + ("zed" in this.v); });
  return { dir: { input: "src" } };
};
