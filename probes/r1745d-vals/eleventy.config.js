module.exports = (c) => {
  c.addFilter("s", function (l) { this.page.all ??= l; this.page.d ??= this.page.date; return [this.page.all === l, this.page.all.length, this.page.d === this.page.date].join(); });
  return { dir: { input: "src" } };
};
