import webc from "@11ty/eleventy-plugin-webc";

export default function (config) {
  config.addPlugin(webc, { components: "src/_components/*.webc" });
  config.addGlobalData("site", { name: "Demo" });
  // Pages have data of the same name as this filter.
  config.addFilter("menu", (items) => items.map((i) => i.url).sort());
  config.addFilter("here", function () { return this.page.url; });
  config.addShortcode("badge", (s) => `[${s}]`);
  config.addNunjucksFilter("njkOnly", (s) => s);
  return { dir: { input: "src" }, htmlTemplateEngine: "webc", markdownTemplateEngine: "webc" };
}
