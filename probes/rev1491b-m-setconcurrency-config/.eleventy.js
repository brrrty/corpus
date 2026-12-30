module.exports = (c) => { c.on("eleventy.config", () => { c.setConcurrency(2); }); };
