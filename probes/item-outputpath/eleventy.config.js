module.exports = function (c) {
  let kept;
  c.addCollection("cats", (col) => {
    kept = col.getFilteredByGlob("src/posts/*.md");
    return [...new Set(kept.flatMap((p) => p.data.categories))].sort();
  });
  c.addCollection("moved", (col) => {
    const posts = col.getFilteredByGlob("src/posts/*.md");
    for (let i = 0; i < posts.length; i++) {
      posts[i].data.permalink += ".html";
      posts[i].outputPath += "/index.html";
      posts[i].data.categories = posts[i].data.categories.map((x) => x.toLowerCase());
    }
    return posts;
  });
  c.addCollection("seen", (col) =>
    col.getAllSorted().filter((p) => p.data.categories).map((p) => `${p.outputPath},${p.data.permalink},${p.data.categories},${p.page.outputPath},${kept.includes(p)}`),
  );
  c.addTransform("t", function (content, outputPath) {
    return `${content}[t:${outputPath},${this.outputPath},${this.page.outputPath}]`;
  });
  c.on("eleventy.after", ({ results }) => {
    const list = results.map((r) => `${r.inputPath} ${r.outputPath} ${r.url}`).sort();
    require("node:fs").writeFileSync("_site/results.txt", list.join("\n") + "\n");
  });
  return { dir: { input: "src" } };
};
