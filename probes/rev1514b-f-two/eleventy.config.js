module.exports = (c) => {
  c.addFilter("put", (l) => { for (const p of l) { p.data = { ...p.data, dk: 1 }; } return "x"; });
  c.addFilter("put2", (l) => { for (const p of l) { p.data = { ...p.data, title: "new" }; } return "x"; });
  return { dir: { input: "src" } };
};
