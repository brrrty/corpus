module.exports = function (config) {
  config.addFilter("getKeys", (o) => Object.keys(o));
  config.addFilter("urls", (l) => l.map((p) => p.url).join(" "));

  return { dir: { input: "src" } };
};
