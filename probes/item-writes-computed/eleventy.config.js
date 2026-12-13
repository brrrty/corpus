module.exports = function (c) {
  c.addCollection("snips", (col) => {
    const post = col.getFilteredByGlob("src/snippets/*");
    for (let i = 0; i < post.length; i++) {
      post[i].data["prevPost"] = post[i - 1];
      post[i].data["nextPost"] = post[i + 1];
    }
    return post;
  });
  return { dir: { input: "src" } };
};
