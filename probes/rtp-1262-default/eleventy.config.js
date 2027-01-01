module.exports = (c) => {
  c.addPlugin(c.resolvePlugin("@11ty/eleventy/html-base-plugin"));
  return { pathPrefix: "/blog/", dir: { input: "src" } };
};
