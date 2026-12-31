module.exports = function (config) {
  config.addFilter("getKeys", (o) => Object.keys(o));
  config.addFilter("urls", (l) => l.map((p) => p.url).join(" "));
  config.addCollection("red", (api) => api.getFilteredByTag("red"));
  return { dir: { input: "src" } };
};
