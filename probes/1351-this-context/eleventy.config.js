module.exports = function (c) {
  c.addFilter("fill", function (s) {
    const env = this.context.environments;
    return s.replace(/\{([\w.]+)\}/g, (_, path) => {
      const v = path.split(".").reduce((o, k) => (o == null ? o : o[k]), env);
      return v === undefined ? "-" : String(v);
    });
  });
  c.addAsyncFilter("fillLater", async function (list) {
    const env = this.context.environments;
    return list.map((s) => s.replace("{title}", env.title));
  });
  c.addFilter("keys", function () {
    return Object.keys(this.context.environments).sort().join(",");
  });
};
