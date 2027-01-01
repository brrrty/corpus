module.exports = function (c) {
  c.addFilter("note", function (s) { const context = { a: 1 }; return s + context.a; });
  c.addFilter("arrow", (s, context) => s + (context || "none"));
  c.addAsyncFilter("later", async function (s) { const context = "c"; return s + context; });
  c.addFilter("keys", function () { return Object.keys(this.context.environments).join(","); });
};
