module.exports = (c) => {
  c.addFilter("names", (o) => Object.keys(o).join());
  c.addFilter("hasNumber", (o) => String("number" in o));
  c.addCollection("a", (api) => {
    const list = api.getFilteredByTag("post"); const p = list.find((x) => x.fileSlug === "one");
    delete p.data.origin.data.settings.iso.slug;
    p.fn = () => 1;
    return list;
  });
  return { dir: { input: "src" } };
};
