module.exports = (c) => {
  c.addDataExtension("json", { parser: async () => { await new Promise((r) => setTimeout(r, 200)); return { k: 1 }; } });
  c.addCollection("inputs", (api) => api.getAll().map((p) => p.inputPath));
  return { dir: { input: "src" } };
};
