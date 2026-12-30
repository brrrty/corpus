module.exports = (c) => {
  c.addCollection("c", (api) => api.getFilteredByTag("post").sort((a, b) => a.inputPath < b.inputPath ? -1 : 1).map((p) => p.data.origin.settings.other));
  c.addCollection("a", (api) => {
    const l = api.getFilteredByTag("post").sort((a, b) => a.inputPath < b.inputPath ? -1 : 1);
    l[1].data.origin.settings.iso.n = 3;
    l[0].fn = () => 1;
    return l;
  });
  return { dir: { input: "src" } };
};
