module.exports = function (c) {
  c.addTemplateFormats("txt2");
  c.addExtension("txt2", { outputFileExtension: "txt", init: async function () { await new Promise((r) => setTimeout(r, 20)); }, compile: async (s) => async () => s });
  c.addCollection("inputs", (api) => api.getAll().map((p) => p.inputPath));
};
