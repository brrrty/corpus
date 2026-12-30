module.exports = (c) => {
  c.addCollection("a", (api) => { const l = api.getFilteredByTag("post"); for (const p of l) { let deep = {}; for (let i = 0; i < 100000; i++) deep = { deep }; const box = {}; p.data.box = box; box.deep = deep; p.data.deep = deep; p.data.meta.n = 1; p.data.dk = 1; } return l; });
  c.addCollection("b", (api) => api.getFilteredByTag("neu").map((p) => p.fileSlug));
  return { dir: { input: "src" } };
};
