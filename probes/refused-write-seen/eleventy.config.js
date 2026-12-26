module.exports = (c) => {
  c.addCollection("a", (api) => {
    const list = api.getFilteredByTag("post");
    for (const p of list) { p.k = 1; p.fn = () => 1; }
    return list;
  });
  return { dir: { input: "src" } };
};
