module.exports = function (c) {
  c.addLiquidTag("put", () => ({
    parse(t) { [this.k, this.v] = t.args.split(" "); },
    render(ctx) { ctx.environments[this.k] = this.v; return ""; },
  }));
  return { dir: { input: "src" } };
};
