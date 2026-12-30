module.exports = (c) => {
  c.addCollection("c", (api) => api.getFilteredByTag("post").sort((a, b) => a.inputPath < b.inputPath ? -1 : 1).map((p) => p.data.page));
  c.addCollection("a", (api) => {
    const l = api.getFilteredByTag("post").sort((a, b) => a.inputPath < b.inputPath ? -1 : 1);
    l[0].page.foo = 3;
    l[0].fn = () => 1;
    return l;
  });
  return { dir: { input: "src" } };
};
