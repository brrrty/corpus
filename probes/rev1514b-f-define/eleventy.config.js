module.exports = (c) => {
  c.addFilter("put", (l) => { for (const p of l) { Object.defineProperty(p, "data", { value: { ...p.data, dk: 1 } }); } return "x"; });
  return { dir: { input: "src" } };
};
