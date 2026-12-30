module.exports = (c) => {
  c.addFilter("put", (l) => { for (const p of l) p.data.dk = 1; return "x"; });
  c.addFilter("put2", (l) => { for (const p of l) if (p.data.dk) p.data.title = "new"; return "x"; });
  return { dir: { input: "src" } };
};
