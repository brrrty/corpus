module.exports = (c) => {
  c.addFilter("push9", (l) => { l.push(9); return ""; });
  c.addFilter("two", (a, b) => { b.push(9); return ""; });
  c.addFilter("quote", (s) => `(${s})`);
  c.addFilter("inner", (l) => { l[0].push(9); return ""; });
  c.addShortcode("sc", (l) => { l.push(9); return ""; });
  c.addShortcode("kw", (o) => { o.l.push(9); return ""; });
  c.addPairedShortcode("box", (s, l) => { if (l) l.push(9); return `<${s}>`; });
  c.addNunjucksGlobal("gpush", (l) => { l.push(9); return ""; });
  c.addNunjucksAsyncFilter("apush", (l, cb) => { l.push(9); cb(null, ""); });
  c.addAsyncShortcode("asc", async (l) => { l.push(9); return ""; });
  return { dir: { input: "src" } };
};
