module.exports = (c) => {
  c.addCollection("a", (api) => {
    const list = api.getFilteredByTag("post");
    const p = list.find((x) => x.fileSlug === "one");
    p.data.origin.data.title = "U";
    p.fn = () => 1;
    return list;
  });
  return { dir: { input: "src" } };
};
