module.exports = function (c) {
  c.addFilter("k", function () { this.v = this.v || { ...this.ctx }; return this.v.who + Object.keys(this.ctx).includes("who") + JSON.stringify(Object.getOwnPropertyDescriptor(this.ctx, "who")); });
  return { dir: { input: "src" } };
};
