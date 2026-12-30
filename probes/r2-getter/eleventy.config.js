module.exports = function (c) {
  const s = { n: 1 }; c.addGlobalData("l", [{ get n() { return s.n; } }]);
  c.on("eleventy.contentMap", () => { s.n = 2; });
  return { dir: { input: "src" } };
};
