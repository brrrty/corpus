import { HtmlBasePlugin } from "@11ty/eleventy";

export default function (c) {
  c.addPlugin(HtmlBasePlugin);
  c.addTransform("mark", async function (content) {
    await new Promise((r) => setTimeout(r, 5));
    return content + `<!--t ${this.page.url} ${this.page.outputPath}-->`;
  });
  c.addTemplateFormats("eng");
  c.addExtension("eng", {
    outputFileExtension: "xml",
    compile(content) {
      return async (data) => {
        const f = c.getFilters().renderTransforms;
        const post = data.collections.post[0].data.page;
        const a = await f.call({ page: data.page }, content.trim(), post, "https://example.com/");
        const b = await f.call({ page: data.page }, content.trim(), undefined, "https://example.com/");
        return `${a}\n${b}\n`;
      };
    },
  });
  return { dir: { input: "src" } };
}
