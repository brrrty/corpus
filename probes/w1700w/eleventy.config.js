module.exports = function (c) {
  const seen = new WeakMap();
  c.addFilter("wm", function () { const had = seen.has(this); seen.set(this, 1); return String(had); });
  return { dir: { input: "src" } };
};
