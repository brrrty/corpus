module.exports = function (c) {
  const vars = (self) => (self.context ? self.context.environments : self.ctx);
  c.addFilter("get", function (k) { const v = vars(this)[k]; return typeof v + (v && v.x ? v.x : ""); });
  c.addFilter("keys", function () { return Object.keys(vars(this)).join(","); });
  c.addFilter("own", function (k) { return String(Object.prototype.hasOwnProperty.call(vars(this), k)); });
};
