module.exports = (c) => {
  c.addFilter("n", function (s) { const h = "k" in this.page; this.page.k = s; const g = Object.keys(this.page).includes("k"); delete this.page.k; return [h, g, "k" in this.page].join(); });
  return { dir: { input: "src" } };
};
