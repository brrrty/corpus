module.exports = (c) => {
  let kept = [];
  c.addFilter("push9", (l) => { l.push(9); return ""; });
  c.addFilter("keep", (l) => { kept = l; return ""; });
  c.addFilter("kept", () => kept.join());
  return { dir: { input: "src" } };
};
