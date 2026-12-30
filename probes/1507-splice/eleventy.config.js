module.exports = (c) => {
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addFilter("f", (l)=>{l.splice(1,1); return l[0].data.collections.post.length});
  return { dir: { input: "src" } };
};
