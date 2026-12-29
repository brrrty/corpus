import webc from "@11ty/eleventy-plugin-webc";

export default function (c) {
  c.addPlugin(webc, { components: "./_components/*.webc" });
  c.addGlobalData("metadata", { title: "Site", author: { name: "Me" } });
  c.addFilter("tagList", (t) => (t || []).filter((x) => x !== "posts"));
  return { dir: { input: "src" }, markdownTemplateEngine: "webc", htmlTemplateEngine: "webc" };
}
