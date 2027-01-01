module.exports = (c) => {
  const m = new WeakMap();
  c.addFilter("w", function (s) { if (!m.has(this.page)) m.set(this.page, []); m.get(this.page).push(s); return String(m.get(this.page).length); });
  c.addFilter("wl", function () { return (m.get(this.page) || []).join(); });
  return { dir: { input: "src" } };
};
