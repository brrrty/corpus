module.exports = (c) => {
  let kept = [];
  c.addFilter("push9", (l) => { l.push(9); return ""; });
  c.addFilter("rev", (l) => { l.reverse(); return "k"; });
  return { dir: { input: "src" } };
};
