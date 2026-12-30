module.exports = (c) => { c.addFilter("pp", () => String(c.pathPrefix)); c.on("eleventy.config", () => { c.pathPrefix = "/sub/"; }); };
