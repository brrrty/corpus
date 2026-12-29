module.exports = (c) => {
  c.addFilter("mk", () => new Date(NaN));
  c.addFilter("f", (d) => { const y = d.getUTCFullYear(); d.setTime(0); return y; });
  return { dir: { input: "src" } };
};
