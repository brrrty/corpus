module.exports = function (c) {
  c.addFilter("setYear", (l) => { l[0].date.setUTCFullYear(1999); return ""; });
  c.addTransform("t", function (s) { return s + this.page.date.getUTCFullYear(); });
  return { dir: { input: "src" } };
};
