import webc from "@11ty/eleventy-plugin-webc";

export default function (config) {
  config.addPlugin(webc, { components: "_components/*.webc" });
  config.addGlobalData("site", { name: "Demo" });
  config.addFilter("tag", (s) => `T${s}`);
  config.addFilter("later", async (s) => `L${s}`);
  return { dir: { input: "src" }, htmlTemplateEngine: "webc", markdownTemplateEngine: "webc" };
}
