const memo = {};
module.exports = (c) => {
  c.addFilter("tagged", (list, kind) => (memo[kind] ??= list.filter((p) => p.data.kind === kind)));
  c.addFilter("newest", (list) => list.sort((a, b) => b.date - a.date));
  c.addFilter("top", (list) => list.sort((a, b) => b.data.rank - a.data.rank));
  return { dir: { input: "src" } };
};
