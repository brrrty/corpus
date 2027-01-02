module.exports = (c) => {
  c.addDataExtension("foo", { parser: async () => ({ k: 1 }) });
  c.addCollection("inputs", (api) => api.getAll().map((p) => p.inputPath));
  return { dir: { input: "src" } };
};
