module.exports = (c) => { c.on("eleventy.before", () => { c.setWatchJavaScriptDependencies(false); }); };
