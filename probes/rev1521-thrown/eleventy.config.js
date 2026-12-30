module.exports = (c) => {
  c.addCollection("a", (api) => {
    const l = api.getFilteredByTag("post");
    for (const p of l) { p.date.setTime(p.fileSlug == "one" ? 4e12 : 1e12); if (p.fileSlug == "two") throw new Error("no"); }
    return l;
  });
  c.addCollection("b", (api) => api.getFilteredByTag("post").map((p) => p.fileSlug));
  return { dir: { input: "src" } };
};
