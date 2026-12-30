module.exports = function (c) {
  let k; c.addCollection("mine", (api) => (k = api.getAll()));
  c.on("eleventy.contentMap", () => { k.pop(); });
  return { dir: { input: "src" } };
};
