module.exports = function (c) {
  c.addPlugin((c) => { c.addTemplateFormats("css"); c.addExtension("css", { outputFileExtension: "css", compile: async (text, p) => { if (p.includes("_")) return; return async () => text.toUpperCase(); } }); });
  return { templateFormats: ["md", "njk", "html"], dir: { input: "src" } };
};
