module.exports = (c) => { c.on("eleventy.before", () => { c.addDateParsing(() => new Date(0)); }); };
