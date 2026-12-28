module.exports = function (c) { c.addTemplateFormats("nj2"); c.addExtension("nj2", { key: "njk" }); return { dir: { input: "src" } }; };
