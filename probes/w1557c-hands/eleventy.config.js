module.exports = (c) => {
  c.addFilter("push9", (l) => { l.push(9); return ""; });
  return { dir: { input: "src" } };
};
