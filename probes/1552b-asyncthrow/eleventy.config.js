module.exports = (c) => {
  c.addCollection("a", (api) => {
    const list = api.getFilteredByTag("post");
    const p = list.find((x) => x.fileSlug === "one");
    p.data.origin.data.settings.iso.number = 3; return Promise.reject(new Error("no"));
    p.fn = () => 1;
    return list;
  });
  return { dir: { input: "src" } };
};
