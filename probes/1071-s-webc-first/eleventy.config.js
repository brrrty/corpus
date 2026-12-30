module.exports = (c) => { c.addPlugin(require("@11ty/eleventy-plugin-webc")); c.addBundle("css", { toFileDirectory: "mine" }); };
