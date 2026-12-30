module.exports = (c) => {
  let kept = [];
  c.addFilter("push9", (l) => { l.push(9); return ""; });
  c.addShortcode("adds", (l) => { l.push(9); return "k"; });
  return { dir: { input: "src" } };
};
