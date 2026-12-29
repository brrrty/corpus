import webc from "@11ty/eleventy-plugin-webc";

export default function (config) {
  config.addPlugin(webc, { components: "_components/*.webc" });
  config.addFilter("type", (s) => `T${s}`);
  config.addFilter("told", function () { return [this.title, this.page.url, "title" in this].join(); });
  return { dir: { input: "src" }, htmlTemplateEngine: "webc" };
}
