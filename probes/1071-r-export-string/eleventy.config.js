module.exports = async (c) => {
  const three = (await import("@11ty/eleventy-plugin-bundle")).default;
  const webc = require("@11ty/eleventy-plugin-webc");
  c.addPlugin(webc); c.addBundle("css", { toFileDirectory: "mine" });
};
