module.exports = (c) => {
  let kept = [];
  c.addFilter("push9", (l) => { l.push(9); return ""; });
  return { dir: { input: "src" } };
};
