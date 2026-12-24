module.exports = async function (c) {
  const { IdAttributePlugin } = await import("@11ty/eleventy");
  c.addPlugin(IdAttributePlugin);
  c.addCollection("moved", (col) => {
    const posts = col.getFilteredByGlob("src/posts/*.md");
    for (const p of posts) p.outputPath += "/index.html";
    return posts;
  });
  return { dir: { input: "src" } };
};
