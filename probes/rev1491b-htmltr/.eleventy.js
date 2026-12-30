module.exports = (c) => { c.on("eleventy.config", () => { c.addPlugin(require("./plug.js"), { immediate: true }); }); };
