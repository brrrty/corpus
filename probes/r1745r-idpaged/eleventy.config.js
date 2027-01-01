module.exports = (c) => {
  let last; c.addFilter("id", function () { const r = last === this.page; last = this.page; return String(r); });
  c.addFilter("same", function (p) { return String(p.url === this.page.url); });
  return { dir: { input: "src" } };
};
