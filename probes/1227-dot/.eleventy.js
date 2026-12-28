module.exports = function (c) {
  c.addTemplate('./_includes/l.njk', '<virtual>{{ content | safe }}</virtual>', {});
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
