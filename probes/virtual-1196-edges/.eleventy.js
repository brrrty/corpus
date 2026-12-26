module.exports = function (c) {
  c.addTemplate("v.njk", "virtual {{ 1 + 1 }}", {});
  c.addTemplate("u.txt", "txt", {});
  c.addTemplate("UP.MD", "upper", {});
  c.addTemplate("noext", "none", {});
  return { templateFormats: ["md"], dir: { input: "src" } };
};
