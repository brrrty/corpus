module.exports = function (c) {
  for (const n of ["h8", "g7", "f6", "e5", "d4", "c3", "b2", "a1"]) c.addTemplate(n + ".md", n, {});
  return { dir: { input: "src" } };
};
