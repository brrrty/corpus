module.exports = function (c) {
  c.addCollection("w", async (col) => {
    const posts = col.getFilteredByGlob("src/posts/*");
    for (const [i, p] of posts.entries()) {
      await null;
      Object.assign(p.data, { title: p.data.title + "!", n: i });
      p.data.permalink = false;
      p.outputPath = p.outputPath.replace("/index.html", ".html");
    }
    return posts;
  });
  c.addCollection("again", (col) => col.getFilteredByTag("post").map((p) => { p.data.title += "+"; return p; }));
  return { dir: { input: "src" } };
};
