module.exports = function (c) {
  c.addFilter("push9", (l) => { l.push(9); return ""; });
  c.addFilter("setYear", (d) => { d.setUTCFullYear(1999); return ""; });
  c.addFilter("first", (l) => { l[0].date.setUTCFullYear(1999); return ""; });
  c.addTransform("t", function (s) { return s + this.page.date.getUTCFullYear(); });
  return { dir: { input: "src" } };
};
