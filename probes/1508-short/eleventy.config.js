module.exports = (c) => {
  c.addCollection("tied", (api) => api.getSortedByDate().filter((p) => p.url === "/p/one/"));
  let m;
  const posts = (api) => m ??= api.getFilteredByTag("post");
  c.addCollection("a", (api) => posts(api));
  c.addCollection("b", (api) => posts(api).map((p) => p.url).sort());
  return { dir: { input: "src" } };
};
