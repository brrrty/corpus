module.exports = function (c) {
  const vars = (self) => (self.context ? self.context.environments : self.ctx);
  const show = (v) => (v && typeof v === "object" ? JSON.stringify(v) : String(v));
  c.addFilter("get", function (k) { return show(vars(this)[k]); });
  c.addFilter("keys", function () { return Object.keys(vars(this)).join(","); });
  c.addFilter("spread", function () { return Object.keys({ ...vars(this) }).join(","); });
  c.addFilter("forin", function () { const o = []; for (const k in vars(this)) o.push(k); return o.join(","); });
  c.addFilter("is", function (k) { return typeof vars(this)[k]; });
  c.addNunjucksFilter("gv", function (k) { return show(this.getVariables()[k]); });
};
