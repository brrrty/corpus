module.exports = function (c) {
  c.addTemplate("y.njk", "y", {});
  c.addTemplate("x.md", "x", {});
  c.addTemplate("a.md", "a", {});
  return { dir: { input: "src" } };
};
