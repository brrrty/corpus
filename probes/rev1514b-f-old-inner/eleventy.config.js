module.exports = (c) => {
  c.addFilter("put", (l) => { for (const p of l) { const o = p.data; p.data = { ...o }; o.meta.n = 9; } return "x"; });
  return { dir: { input: "src" } };
};
