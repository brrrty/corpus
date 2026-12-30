module.exports = (c) => {
  c.addFilter("put", (l) => { for (const p of l) { p.data = null; } return "x"; });
  return { dir: { input: "src" } };
};
