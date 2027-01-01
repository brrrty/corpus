module.exports = function (c) {
  c.addPassthroughCopy("admin0");
  c.addPassthroughCopy("admin1");
  c.addPassthroughCopy("admin2");
  c.addPassthroughCopy("admin3");
  c.addGlobalData("layout", "base.njk");
}
