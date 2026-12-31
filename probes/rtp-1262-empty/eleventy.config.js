module.exports = (c) => {
  c.addPlugin(require("@11ty/eleventy").HtmlBasePlugin, { baseHref: "" });
  return { pathPrefix: "/blog/", dir: { input: "src" } };
};
