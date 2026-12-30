module.exports = function (c) {
  const k = globalThis.k = []; c.addGlobalData("l", [1, 2]);
  c.on("eleventy.contentMap", () => { for (const o of k) o.n = 9; });
  return { dir: { input: "src" } };
};
