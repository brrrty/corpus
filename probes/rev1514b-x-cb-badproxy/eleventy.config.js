module.exports = (c) => {
  c.addCollection("a", (api) => { const l = api.getFilteredByTag("post"); for (const p of l) { p.data = new Proxy({ ...p.data }, { ownKeys() { throw new Error("no list"); } }); } return l; });
  return { dir: { input: "src" } };
};
