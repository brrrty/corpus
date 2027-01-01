module.exports = async (c) => { const three = (await import("@11ty/eleventy-plugin-bundle")).default; c.addPlugin(require("@11ty/eleventy-plugin-webc")); c.addPlugin(three); };
