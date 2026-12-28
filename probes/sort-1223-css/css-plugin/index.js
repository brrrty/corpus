module.exports = (c) => {
  c.addTemplateFormats("css");
  c.addExtension("css", { outputFileExtension: "css", compile: async (t) => async () => t });
};
