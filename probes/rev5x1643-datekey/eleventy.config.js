module.exports = (c) => {
  const kept = new Date(0);
  c.addGlobalData("eleventyComputed.a", () => (d) => { kept.setUTCFullYear(kept.getUTCFullYear() + 1); return { w: kept }; });
  c.addGlobalData("eleventyComputed.b", () => (d) => d.a.w);
  return { dir: { input: "src" } };
};
