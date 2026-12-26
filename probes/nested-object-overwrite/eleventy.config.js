module.exports = (c) => {
  c.addCollection("posts", (col) => col.getFilteredByGlob("src/p/*.md").map((p, i) => { p.data.info = { number: i + 5 }; return p; }));
  return { dir: { input: "src" } };
};
