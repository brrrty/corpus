module.exports = (c) => {
  c.addPlugin(require("@11ty/eleventy").HtmlBasePlugin, { baseHref: "https://h.com/base/" });
  return { pathPrefix: "/blog/", dir: { input: "src" } };
};
