module.exports = (c) => {
  c.addDataExtension("foo", { parser: async (s) => { const { h } = await import("./lib/h.mjs"); return { k: h }; } });
  c.addCollection("inputs", (api) => api.getAll().map((p) => p.inputPath));
  return { dir: { input: "src" } };
};
