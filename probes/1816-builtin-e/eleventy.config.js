module.exports = (c) => {
  c.addDataExtension("foo", { parser: async (s) => { const { inspect } = await import("node:util"); return { k: inspect(s) }; } });
  c.addCollection("inputs", (api) => api.getAll().map((p) => p.inputPath));
  return { dir: { input: "src" } };
};
