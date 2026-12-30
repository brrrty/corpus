module.exports = (c) => {
  c.addCollection("a", (api) => {
    const l = api.getFilteredByTag("post");
    for (const p of l) { Object.defineProperty(p, "date", { value: new Date(p.fileSlug == "one" ? 4e12 : 1e12), enumerable: true, configurable: true, writable: true }); }
    return l;
  });
  c.addCollection("b", (api) => api.getFilteredByTag("post").map((p) => p.fileSlug));
  return { dir: { input: "src" } };
};
