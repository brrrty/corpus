module.exports = function (c) {
  c.addFilter("count", function () { this.n = (this.n || 0) + 1; return this.n; });
  c.addFilter("sets", function () { const had = "mine" in this; this.mine = 1; return String(had); });
  c.addFilter("reads", function () { return String(this.mine); });
  c.addFilter("de", function () { const h = "hid" in this; if (!h) Object.defineProperty(this, "hid", { value: 7 }); return h + "" + this.hid + Object.keys(this).includes("hid"); });
  return { dir: { input: "src" } };
};
