module.exports = function (c) {
  c.addLiquidFilter("kind", function (k) { const v = this.context.environments[k]; return typeof v + (v && v.x ? v.x : "") + (Array.isArray(v) ? v[0] : ""); });
  c.addLiquidFilter("has", function (k) { return String(k in this.context.environments); });
  c.addLiquidFilter("keys", function () { return Object.keys(this.context.environments).join(","); });
  c.addNunjucksFilter("kind", function (k) { const v = this.ctx[k]; return typeof v + (v && v.x ? v.x : "") + (Array.isArray(v) ? v[0] : ""); });
  c.addNunjucksFilter("has", function (k) { return String(k in this.ctx); });
};
