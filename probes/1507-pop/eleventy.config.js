module.exports = (c) => {
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addFilter("f", (l)=>{const x=l[0]; l.pop(); return x.data.collections.post.length});
  return { dir: { input: "src" } };
};
