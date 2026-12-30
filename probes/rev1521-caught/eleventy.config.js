module.exports = (c) => {
  c.addCollection("a", (api) => {
    const l = api.getFilteredByTag("post");
    for (const p of l) { p.date = new Date(p.fileSlug == "one" ? 4e12 : 1e12); }
    return l;
  });
  c.addCollection("b", (api) => { try { return api.getFilteredByTag("post").map((p) => p.fileSlug); } catch { return ["no"]; } });
  return { dir: { input: "src" } };
};
