module.exports = function (c) {
  let last = "none"; let n = 0; const seen = [];
  c.addFilter("remember", (s) => { const l = last; last = s; return l; });
  c.addFilter("count", (s) => s + ++n);
  c.addFilter("readcount", (p) => { const t = p.templateContent; return t + ++n; });
  c.addFilter("countread", (p) => { const m = ++n; return p.templateContent + m; });
  c.addFilter("tryread", (p) => { try { return p.templateContent + ++n; } catch (e) { return "caught" + ++n; } });
  c.addPairedShortcode("wrap", (s, k) => { const l = last; last = k; return "[" + s + "]" + l; });
  c.addAsyncFilter("arem", async (s) => { const l = last; last = s; return l; });
  c.addFilter("quiet", (s) => { n++; return s; });
  c.addFilter("keys", (p) => { const t = {...p.data}; return Object.keys(t).length > 0 ? "k" + ++n : ""; });
  c.addFilter("firstread", (l) => { const m = ++n; return l[0].templateContent + m; });
  c.addShortcode("sread", (p) => { const m = ++n; return p.templateContent + m; });
  c.addShortcode("stry", (p) => { try { return p.templateContent + ++n; } catch (e) { return "caught" + ++n; } });
  c.addAsyncFilter("aread", async (p) => { const m = ++n; return p.templateContent + m; });
  return { dir: { input: "src" } };
};
