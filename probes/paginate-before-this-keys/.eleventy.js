module.exports = function (c) {
  c.addFilter("keepLang", (l) => l);
  c.addShortcode("greet", (n) => `hi ${n}`);
  return { dir: { input: "src" } };
};
