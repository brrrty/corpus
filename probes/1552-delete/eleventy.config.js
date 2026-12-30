module.exports = (c) => {
  c.addCollection("a", (api) => {
    const list = api.getFilteredByTag("post");
    const p = list.find((x) => x.fileSlug === "one");
    delete p.data.origin.data.title;
    p.fn = () => 1;
    return list;
  });
  return { dir: { input: "src" } };
};
