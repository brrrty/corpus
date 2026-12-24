module.exports = function (c) {
  c.addFilter("keepLang", (l) => l);
  c.addShortcode("greet", (n) => `hi ${n}`);
  c.addGlobalData("rows", ["a", "b", "c"]);
  return { dir: { input: "src" } };
};
