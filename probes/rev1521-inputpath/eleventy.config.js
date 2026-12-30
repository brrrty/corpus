module.exports = (c) => {
  c.addCollection("a", (api) => {
    const l = api.getFilteredByTag("post");
    for (const p of l) { p.inputPath = "./src/q/" + p.fileSlug + ".md"; p.fn = () => 1; }
    return l;
  });
  c.addCollection("b", (api) => api.getFilteredByGlob("src/q/*.md").map((p) => p.fileSlug));
  return { dir: { input: "src" } };
};
