module.exports = (c) => {
  c.addFilter("put", (l) => { for (const p of l) { p.data = { ...p.data, dk: 1 }; throw new Error("no"); } return "x"; });
  return { dir: { input: "src" } };
};
