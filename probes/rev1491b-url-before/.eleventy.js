module.exports = (c) => { c.on("eleventy.before", () => { c.addUrlTransform(() => "/changed/"); }); };
