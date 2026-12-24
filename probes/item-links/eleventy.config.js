module.exports = function (c) {
  let memo;
  const title = (p) => (p ? p.data.title : "-");
  c.addCollection("zero", (col) => (memo = col.getFilteredByGlob("src/snippets/*")));
  c.addCollection("snips", (col) => {
    const post = col.getFilteredByGlob("src/snippets/*");
    for (let i = 0; i < post.length; i++) {
      post[i].data["prevPost"] = post[i - 1];
      post[i].data["nextPost"] = post[i + 1];
    }
    return post.reverse();
  });
  c.addCollection("later", () => memo.map((p) => `${title(p.data.prevPost)}<${title(p)}>${title(p.data.nextPost)}`));
  c.addCollection("near", () => {
    memo.forEach((p) => { p.data.near = { list: [memo[0], p], n: memo.length }; });
    return memo;
  });
  return { dir: { input: "src" } };
};
