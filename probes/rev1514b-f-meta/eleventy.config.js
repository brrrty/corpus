module.exports = (c) => {
  c.addFilter("put", (l) => { for (const p of l) { p.data = { ...p.data, meta: { n: 9 } }; } return "x"; });
  return { dir: { input: "src" } };
};
