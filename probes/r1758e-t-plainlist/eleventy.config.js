module.exports = function (c) {
  c.addFilter("t", function (k) { this.dict = this.dict || { en: { home: "Home", about: "About" }, de: { home: "Start", about: "Info" } }[this.ctx.lang]; return this.dict[k]; });
  c.addFilter("plain", function (v) { return "p" + v; });
  c.addFilter("count", function () { this.n = (this.n || 0) + 1; return this.n; });
  c.addFilter("first", function (v) { this.first = this.first || v; return JSON.stringify(this.first); });
  return { dir: { input: "src" } };
};
