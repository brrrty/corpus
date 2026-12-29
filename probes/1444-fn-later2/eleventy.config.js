module.exports = function (c) {
  let last = "none"; let n = 0; const seen = [];
  c.addFilter("remember", (s) => { const l = last; last = s; return l; });
  c.addFilter("count", (s) => s + ++n);
  c.addFilter("readcount", (p) => { const t = p.templateContent; return t + ++n; });
  c.addFilter("countread", (p) => { const m = ++n; return p.templateContent + m; });
  c.addFilter("tryread", (p) => { try { return p.templateContent + ++n; } catch (e) { return "caught" + ++n; } });
  c.addPairedShortcode("wrap", (s, k) => { const l = last; last = k; return "[" + s + "]" + l; });
  c.addAsyncFilter("arem", async (s) => { const l = last; last = s; return l; });
  return { dir: { input: "src" } };
};
