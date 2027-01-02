module.exports = function (c) {
  for (const n of ["a/b/c/d/e/z9", "a/b/c/y8", "x7", "a/w6", "a/b/c/d/v5", "u4"]) c.addTemplate(n + ".md", n, {});
  return { dir: { input: "src" } };
};
