module.exports = function (c) {
  let map;
  c.on("eleventy.contentMap", (m) => { map = m; });  c.addFilter("show", () => JSON.stringify(map));
  c.addPreprocessor("drafts", "*", (data) => { if (data.draft) return false; });
  return { dir: { input: "src" } };
};
