import webc from "@11ty/eleventy-plugin-webc";

export default function (c) {
  c.addPlugin(webc, { components: "./_components/*.webc" });
  c.addFilter("same", (s) => s);
  return { dir: { input: "src" }, markdownTemplateEngine: "webc", htmlTemplateEngine: "webc" };
}
