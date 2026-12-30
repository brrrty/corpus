module.exports = (c) => {
  c.addFilter("put", (l) => { for (const p of l) { p.data = new Proxy({ ...p.data }, { ownKeys() { throw new Error("no list"); } }); } return "x"; });
  return { dir: { input: "src" } };
};
