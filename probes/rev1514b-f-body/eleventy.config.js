module.exports = (c) => {
  c.addFilter("put", (l) => { for (const p of l) { p.data = { ...p.data, dk: 1 }; } return "x"; });
  return { dir: { input: "src" } };
};
