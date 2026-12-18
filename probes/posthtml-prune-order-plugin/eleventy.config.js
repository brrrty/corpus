module.exports = function (eleventyConfig) {
  eleventyConfig.addBundle("css");
  // The same plugin, added from inside a plugin function.
  eleventyConfig.addPlugin((c) => {
    c.htmlTransformer.addPosthtmlPlugin("html", () => (tree) => {
      let styles = 0;
      tree.match({ tag: "style" }, (node) => { styles++; return node; });
      tree.match({ tag: "body" }, (node) => { node.content.push(`styles-seen:${styles}`); return node; });
      return tree;
    });
  });
};
