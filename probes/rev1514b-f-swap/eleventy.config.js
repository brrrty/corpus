module.exports = (c) => {
  c.addFilter("put", (l) => { const a = l[0].data; l[0].data = l[1].data; l[1].data = a; return "x"; });
  return { dir: { input: "src" } };
};
