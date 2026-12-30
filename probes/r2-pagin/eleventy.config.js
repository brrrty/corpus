module.exports = function (c) {
  const l = [{ n: 1 }, { n: 2 }]; c.addGlobalData("l", l);
  c.on("eleventy.contentMap", () => { l[0].n = 9; });
  return { dir: { input: "src" } };
};
