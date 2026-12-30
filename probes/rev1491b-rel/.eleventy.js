module.exports = (c) => { c.on("eleventy.config", () => { c.addPassthroughCopy("img/*.txt", { mode: "html-relative" }); }); };
