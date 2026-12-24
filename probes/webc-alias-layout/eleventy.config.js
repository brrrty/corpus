import webc from "@11ty/eleventy-plugin-webc";

export default function (config) {
  config.addPlugin(webc);
  config.addLayoutAlias("default", "layouts/default.webc");
  return { dir: { input: "src" }, htmlTemplateEngine: "webc" };
}
