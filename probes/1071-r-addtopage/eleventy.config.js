module.exports = async (c) => {
  const three = (await import("@11ty/eleventy-plugin-bundle")).default;
  const webc = require("@11ty/eleventy-plugin-webc");
  c.addPlugin(webc); c.addBundle("css", { toFileDirectory: "mine" }); c.addFilter("add", function (s) { c.getBundleManagers().css.addToPage(this.page.url, s); return ""; });
};
