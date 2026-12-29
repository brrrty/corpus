import webc from "@11ty/eleventy-plugin-webc";

export default function (config) {
  config.addPlugin(webc, { components: "_components/*.webc" });
  config.addGlobalData("site", { name: "Demo" });
  config.addFilter("urls", (items) => items.map((i) => i.url).sort());
  config.addFilter("type", (s) => `T${s}`);
  return { dir: { input: "src" }, htmlTemplateEngine: "webc", markdownTemplateEngine: "webc" };
}
