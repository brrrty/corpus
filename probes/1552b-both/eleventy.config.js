module.exports = (c) => {
  c.addCollection("a", (api) => {
    const list = api.getFilteredByTag("post");
    const p = list.find((x) => x.fileSlug === "one");
    p.data.origin.data.settings.iso.number = 3; list.find((x) => x.fileSlug === "two").data.origin.data.extra = 4;
    p.fn = () => 1;
    return list;
  });
  return { dir: { input: "src" } };
};
