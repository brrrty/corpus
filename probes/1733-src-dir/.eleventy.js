module.exports = function (c) {
  c.addPassthroughCopy("src/admin0");
  c.addPassthroughCopy("src/admin1");
  c.addPassthroughCopy("src/admin2");
  c.addPassthroughCopy("src/admin3");
  return { dir: { input: "src" } };
}
