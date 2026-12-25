module.exports = (c) => {
  c.addCollection("moved", (col) => {
    for (const p of col.getFilteredByGlob("src/posts/*.md")) p.outputPath = "./_site/moved";
    return [];
  });
  return { dir: { input: "src" } };
};
