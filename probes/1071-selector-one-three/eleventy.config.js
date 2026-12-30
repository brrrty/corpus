module.exports = async (c) => {
  const three = (await import("@11ty/eleventy-plugin-bundle")).default;
  const webc = require("@11ty/eleventy-plugin-webc");
  const one = require("./node_modules/@11ty/eleventy-plugin-webc/node_modules/@11ty/eleventy-plugin-bundle");
  c.addBundle("css", { bundleHtmlContentFromSelector: "style", toFileDirectory: "mine" }); c.addPlugin(one); c.addPlugin(three);
};
