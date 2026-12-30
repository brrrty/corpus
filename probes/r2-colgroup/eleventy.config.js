module.exports = function (c) {
  let k; c.addCollection("mine", (api) => (k = { x: api.getAll() }));
  c.on("eleventy.contentMap", () => { k.y = [k.x[0]]; });
  return { dir: { input: "src" } };
};
