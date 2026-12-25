// How a filter copied from `getFilters()` behaves by what it is called on, and which filter a
// later plugin's `addFilter` of the same name leaves there.
module.exports = async (c) => {
  const { I18nPlugin, HtmlBasePlugin } = await import("@11ty/eleventy");
  c.addPlugin(I18nPlugin, { defaultLanguage: "en", filters: { url: "my_url", links: "my_links" } });
  c.addPlugin(HtmlBasePlugin);
  c.addFilter("slugify", (s) => `own:${s}`);
  c.addPlugin((c) => c.addFilter("addPathPrefixToFullUrl", (s) => `later:${s}`));
  c.addPlugin((c) => {
    const f = c.getFilters();
    c.addTemplateFormats("eng");
    c.addExtension("eng", {
      compile: () => async (data) => {
        const { page, eleventy } = data;
        const out = [];
        const line = (label, fn) => {
          let v;
          try { v = JSON.stringify(fn()); } catch (e) { v = "threw"; }
          out.push(`${label}: ${v}`);
        };
        const self = { page, eleventy };
        const html = f.htmlBaseUrl;
        const url = f.my_url;
        line("html this", () => html.call(self, "x", "https://x.org/"));
        line("html detached", () => html("x", "https://x.org/"));
        line("html method", () => f.htmlBaseUrl("x", "https://x.org/"));
        line("html other page", () => html.call({ page: { url: "/other/dir/" } }, "x", "https://x.org/"));
        line("url this", () => url.call(self, "/about/"));
        line("url detached", () => url("/about/"));
        line("url other page", () => url.call({ page: { url: "/fr/zz/" } }, "/about/"));
        line("links this", () => f.my_links.call(self));
        line("later", () => f.addPathPrefixToFullUrl.call(self, "/a/"));
        line("slugify", () => f.slugify.call(self, "A b"));
        return out.join("\n") + "\n";
      },
    });
  });
  return { dir: { input: "src" } };
};
