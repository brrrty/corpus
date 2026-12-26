module.exports = (c) => { c.addTemplateFormats('css,html'); c.addExtension("css", { outputFileExtension: "css", compile: async (text) => async () => text.toUpperCase() }); };
