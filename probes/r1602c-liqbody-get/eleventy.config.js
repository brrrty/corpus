module.exports = (c) => {
  c.addShortcode("ok", () => "k");
  c.addShortcode("echo", (...a) => JSON.stringify(a));
  c.addPairedShortcode("wrap", (body, ...a) => "(" + body + "|" + JSON.stringify(a) + ")");
  c.addShortcode("adc", function () { (this.ctx.getSync ? this.ctx.getSync(["nums","list"]) : this.ctx.nums.list).push(9); return "k"; });
  return { dir: { input: "src" } };
};
