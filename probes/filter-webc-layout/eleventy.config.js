// Which page a WebC helper sees in a layout several pages share, in a paginated template, after an
// await, and through a filter that calls another one.
const webc = require("@11ty/eleventy-plugin-webc");
module.exports = async (c) => {
  const { I18nPlugin, HtmlBasePlugin } = await import("@11ty/eleventy");
  c.addPlugin(I18nPlugin, { defaultLanguage: "en" });
  c.addPlugin(HtmlBasePlugin);
  c.addPlugin(webc, { scopedHelpers: ["css", "js", "html", "htmlBaseUrl"] });
  c.addFilter("tell", function (l) { return `${l}|${this.page?.url}`; });
  c.addFilter("viaThis", function (u) { return c.getFilter("htmlBaseUrl").call(this, u, "https://x.org/"); });
  c.addAsyncShortcode("later", async function (l) { await new Promise((r) => setTimeout(r, 5)); return `${l}|${this.page?.url}`; });
  return { dir: { input: "src" } };
};
