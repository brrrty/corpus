module.exports = function (c) {
  c.addFilter("count", function () { this.n = (this.n || 0) + 1; return this.n; });
  c.addFilter("sets", function () { const had = "mine" in this; this.mine = 1; return String(had); });
  c.addFilter("reads", function () { return String(this.mine); });
  c.addFilter("po", function () { const u = this.page.url; this.q = 1; this.page = { url: "/zz/" }; return u; }); c.addFilter("pr", function () { return this.page.url + this.q; });
  return { dir: { input: "src" } };
};
