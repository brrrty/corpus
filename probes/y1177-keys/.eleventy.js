module.exports = (c) => {
  c.addCollection("f", (a) => a.getFilteredByTag("t"));
  c.addCollection("two", (a) => a.getFilteredByTags("t", "u"));
  c.addCollection("every", (a) => a.getAllSorted());
  c.addCollection("glob", (a) => a.getFilteredByGlob("**/*.md"));
};
