module.exports = function (c) {
  let last = "none"; let n = 0; const seen = [];
  c.addFilter("remember", (s) => { const l = last; last = s; return l; });
  c.addFilter("count", (s) => s + ++n);
  c.addFilter("note", (s) => { seen.push(s); return ""; });
  c.addFilter("seen", () => seen.join());
  c.addShortcode("rem", (s) => { const l = last; last = s; return l; });
  return { dir: { input: "src" } };
};
