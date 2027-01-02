module.exports = (c) => {
  c.addDataExtension("foo", { read: false, parser: async (p) => ({ k: await require("node:fs").promises.readFile(p, "utf8") }) });
  c.addCollection("inputs", (api) => api.getAll().map((p) => p.inputPath));
  return { dir: { input: "src" } };
};
