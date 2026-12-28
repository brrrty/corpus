module.exports = function (c) {
  c.addShortcode("ctx", function () { return `ctx:${this.ctx && this.ctx.title}`; });
  return { dir: { input: "src" } };
};
