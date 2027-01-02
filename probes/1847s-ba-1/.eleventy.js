module.exports = function (c) {
  c.addTemplate("a.md", "a", {});
  c.addTemplate("x.md", "x", {});
  c.addTemplate("y.njk", "y", {});
  return { dir: { input: "src" } };
};
