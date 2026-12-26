module.exports = function (c) {
  const inner = function () { return typeof this.ctx + "/" + Object.keys(this).join(); };
  c.addShortcode("sp", function () { return inner.call({ ...this }); });
  return { dir: { input: "src", output: "_site" } };
};
