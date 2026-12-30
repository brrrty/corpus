module.exports = (c) => {
  c.addCollection("a", (api) => {
    const l = api.getFilteredByTag("post");
    for (const p of l) { p.data.page.date.setTime(p.fileSlug == "one" ? 4e12 : 1e12); p.fn = () => 1; }
    return l;
  });
  c.addCollection("b", (api) => api.getFilteredByTag("post").map((p) => p.fileSlug));
  return { dir: { input: "src" } };
};
