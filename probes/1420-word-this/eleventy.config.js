module.exports = function (c) {
  c.addFilter("note", function (s) { const context = { a: 1 }; return s + context.a; });
  c.addFilter("arrow", (s, context) => s + (context || "none"));
  const helper = (self, s) => s + self.page.url;
  c.addFilter("passes", function (s) { return helper(this, s); });
};
