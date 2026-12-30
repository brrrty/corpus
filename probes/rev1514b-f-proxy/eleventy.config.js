module.exports = (c) => {
  c.addFilter("put", (l) => { for (const p of l) { p.data = new Proxy({ ...p.data }, { get: (t, k) => k === "dk" ? 1 : t[k] }); } return "x"; });
  return { dir: { input: "src" } };
};
