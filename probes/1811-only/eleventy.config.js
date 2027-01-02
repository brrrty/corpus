module.exports = function (c) {
  let n = 0;
  const read = (p) => { const m = ++n; return (p ? p.templateContent : "none") + m; };
  c.addFilter("countread", read);
  c.addShortcode("countshort", read);
  c.addAsyncFilter("countasync", async (p) => { const m = ++n; await null; return p.templateContent + m; });
  c.addFilter("countall", (l) => { const m = ++n; return l.map((p) => p.templateContent.trim()).join("|") + m; });
  c.addFilter("keys", (p) => { const m = ++n; return Object.keys({ ...p }).includes("templateContent") + "," + ("templateContent" in p) + m; });
  c.addFilter("maybe", (p) => { const m = ++n; try { return p.templateContent + m; } catch (e) { return "caught" + m; } });
  return { dir: { input: "src" } };
};
