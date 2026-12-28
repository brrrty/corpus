module.exports = function (c) {
  c.addTemplate('_includes/inc.njk', 'VIRTUAL-INCLUDE', {});
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
