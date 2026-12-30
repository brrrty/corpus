module.exports = (c) => {
  const o = { v: 0 };
  c.addGlobalData("eleventyComputed", { l: () => o });
  c.addShortcode("flip", () => { o.v = 1 - o.v; return ""; });
  return { dir: { input: "src" } };
};
