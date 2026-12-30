module.exports = function (c) {
  let k; c.addCollection("mine", (api) => (k = api.getFilteredByGlob("src/*.njk")));
  c.on("eleventy.contentMap", () => { k.reverse(); });
  return { dir: { input: "src" } };
};
