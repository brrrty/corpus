module.exports = (c) => {
  c.setTemplateFormats(["css", "html"]);
  c.addExtension("css", { outputFileExtension: "css", compile: async (text) => async () => text.toUpperCase() });
  c.addExtension("txt", { outputFileExtension: "txt", compile: async (text) => async () => text.toUpperCase() });
};
