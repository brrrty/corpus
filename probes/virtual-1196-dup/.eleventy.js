module.exports = function (c) {
  c.addTemplate("v.njk", "1", {});
  c.addTemplate("v.njk", "2", {});
  return { templateFormats: ["md"], dir: { input: "src" } };
};
