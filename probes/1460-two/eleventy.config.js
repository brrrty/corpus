module.exports = function (c) {
  let map;
  c.on("eleventy.contentMap", (m) => { map = m; });
  c.addFilter("maps", () => JSON.stringify(map));
  return { dir: { input: "src" } };
};
