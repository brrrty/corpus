module.exports = (c) => {
  c.addCollection("a", (api) => {
    const list = api.getFilteredByTag("post");
    const p = list[0];
    p.data.bag.k = 3;
    p.fn = () => 1;
    return list;
  });
  return { dir: { input: "src" } };
};
