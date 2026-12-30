module.exports = function (c) {
  let map;
  c.addPlugin(async (cc) => { await null; cc.on("eleventy.contentMap", (m) => { map = m; }); });  c.addFilter("show", () => JSON.stringify(map));
  return { dir: { input: "src" } };
};
