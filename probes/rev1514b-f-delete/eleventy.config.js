module.exports = (c) => {
  c.addFilter("put", (l) => { for (const p of l) { delete p.data; } return "x"; });
  return { dir: { input: "src" } };
};
