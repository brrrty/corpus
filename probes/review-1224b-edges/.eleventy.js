module.exports = function (c) {
  // A file at each path, in a format the list leaves out.
  c.addTemplate("ignored.njk", "virtual", {});
  c.addTemplate("_includes/inc.njk", "virtual", {});
  c.addTemplate("sub/deep.html", "virtual", {});
  // No file.
  c.addTemplate("j.11ty.js", "module.exports = () => 'j'", {});
  c.addTemplate("noext", "virtual", {});
  return { templateFormats: ["md"], dir: { input: "src" } };
};
