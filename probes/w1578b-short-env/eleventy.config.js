module.exports = function (c) {
  c.addGlobalData("store", process.env);
  c.addShortcode("card", (i) => `<${i.title}>`); c.addFilter("cards", (l) => l.map(i => ({ ...i.data })));
  return { dir: { input: "src" } };
};
