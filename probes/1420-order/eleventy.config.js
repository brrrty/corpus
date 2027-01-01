module.exports = function (c) {
  c.addFilter("keys", function () { return Object.keys(this.context.environments).join(","); });
  c.addFilter("entries", function () { return Object.entries({ ...this.context.environments }).filter(([, v]) => typeof v !== "object").map(String).join(";"); });
};
