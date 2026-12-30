module.exports = (c) => { c.on("eleventy.before", () => { c.setConcurrency(2); }); };
