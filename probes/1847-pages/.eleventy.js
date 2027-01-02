module.exports = function (c) {
  c.addTemplate("y.njk", "{{ n }}", { tags: ["post"], ns: [3, 1, 2], pagination: { data: "ns", size: 1, alias: "n", addAllPagesToCollections: true }, permalink: "/y/{{ n }}/" });
  c.addTemplate("x.md", "x", { tags: ["post"] });
  c.addTemplate("nulldate.md", "n", { tags: ["post"], date: null });
  c.addTemplate("a.md", "a", { tags: ["post"] });
  return { dir: { input: "src" } };
};
