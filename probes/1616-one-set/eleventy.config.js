module.exports = function (config) {
  config.addFilter("getKeys", (o) => Object.keys(o).join(" "));
  return { dir: { input: "src" } };
};
