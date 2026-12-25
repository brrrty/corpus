module.exports = function (c) {
  let n = 0;
  c.addCollection("listed", (api) => { n++; return api.getAll().sort((a, b) => (a.inputPath < b.inputPath ? -1 : 1)); });
  c.addFilter("n", () => n);
  return { dir: { input: "src" } };
};
