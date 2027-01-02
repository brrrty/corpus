module.exports = function (c) {
  for (const n of ["z", "m", "a"]) c.addTemplate(n + ".md", "---\ntags: post\ntitle: t\n---\n# " + n, {});
  return { dir: { input: "src" } };
};
