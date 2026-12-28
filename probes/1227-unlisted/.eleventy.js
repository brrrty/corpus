module.exports = function (c) {
  c.addTemplate('_includes/l.njk', '<virtual>{{ content | safe }}</virtual>', {});
  return { templateFormats: ["md"], dir: { input: "src" } };
};
