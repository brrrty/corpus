module.exports = (c) => {
  let kept;
  c.addCollection("a", (api) => (kept = api.getFilteredByGlob("**/p/*.md")));
  c.addCollection("b", () => { kept.reverse(); return [Symbol("s")]; });
  return { dir: { input: "src" } };
};
