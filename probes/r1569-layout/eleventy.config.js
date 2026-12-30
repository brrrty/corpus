module.exports = function (c) {
  let map;
  c.on("eleventy.contentMap", (m) => { map = m; });
  const memo = {};
  c.addFilter("from", (u) => (memo[u] ||= map.urlToInputPath[u].inputPath));
  c.addAsyncFilter("afrom", async (u) => map.inputPathToUrl[map.urlToInputPath[u].inputPath].length);
  return { dir: { input: "src" } };
};
