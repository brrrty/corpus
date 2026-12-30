module.exports = (c) => {
  c.addCollection("a", (api) => { const l = api.getFilteredByTag("post"); for (const p of l) { p.data = new Proxy({ ...p.data }, { get: (t, k) => (k === "tags" ? ["post", "neu"] : k === "dk" ? 1 : t[k]) }); } return l; });
  c.addCollection("b", (api) => api.getFilteredByTag("neu").map((p) => p.fileSlug));
  return { dir: { input: "src" } };
};
