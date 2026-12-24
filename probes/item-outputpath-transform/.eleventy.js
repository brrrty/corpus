module.exports = function (c) {
  c.addCollection("moved", (col) => {
    const posts = col.getFilteredByGlob("src/posts/*.md");
    for (const p of posts) p.outputPath += "/index.html";
    return posts;
  });
  c.addTransform("min", function (content, outputPath) {
    return outputPath.endsWith(".html") ? content.replace(/\s+/g, " ") + "<!--min-->" : content;
  });
  return { dir: { input: "src" } };
};
