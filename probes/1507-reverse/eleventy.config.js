module.exports = (c) => {
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addFilter("f", (l)=>l[0].data.collections.post.reverse().length);
  return { dir: { input: "src" } };
};
