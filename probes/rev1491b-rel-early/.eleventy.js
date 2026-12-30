module.exports = (c) => { c.addPassthroughCopy("img/*.md2", { mode: "html-relative" }); c.on("eleventy.config", () => { c.addPassthroughCopy("img/*.txt", { mode: "html-relative" }); }); };
