module.exports = (c) => {
  c.addFilter("put", (l) => { l.data = { ...l.data, dk: 1 }; return "x"; });
  return { dir: { input: "src" } };
};
