module.exports = function (c) {
  c.addCollection("inputs", (api) => api.getAll().map((p) => p.inputPath));
};
