module.exports = (c) => {
  c.on("eleventy.config", () => {
    const h = c.htmlTransformer;
    if (h) { h.addUrlTransform("html", (u) => "/u" + u); h.addPosthtmlPlugin("html", () => (tree) => { tree.push("[posthtml]"); return tree; }); }
  });
};
