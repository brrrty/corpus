module.exports = (c) => {
  c.addCollection("a", (api) => {
    const l = api.getFilteredByTag("post");
    for (const p of l) { p.data.tags = ["post","neu"]; }
    return l;
  });
  c.addCollection("b", (api) => api.getFilteredByTag("neu").map((p) => p.fileSlug));
  return { dir: { input: "src" } };
};
