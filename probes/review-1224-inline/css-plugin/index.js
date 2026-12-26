module.exports = (c) => { c.addTemplateFormats('css'); c.addExtension("css", { outputFileExtension: "css", compile: async (text) => async () => text.toUpperCase() }); };
