module.exports = (c) => {
  c.addAsyncFilter("put", async (l) => { await null; for (const p of l) { p.data = { ...p.data, dk: 1 }; } return "x"; });
  return { dir: { input: "src" } };
};
