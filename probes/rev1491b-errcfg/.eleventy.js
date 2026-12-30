module.exports = (c) => { c.on("eleventy.config", () => { c.configureErrorReporting({ allowMissingExtensions: true }); }); };
