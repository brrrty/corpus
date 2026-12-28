module.exports = function (c) {
  c.addTemplate('_layouts/l.njk', '<b>{{ content | safe }}</b>', {});
  c.addTemplate('_includes/i.njk', '<i>{{ content | safe }}</i>', {});
  c.addTemplate('v.md', 'virtual', { layout: 'l.njk' });
  return { templateFormats: ["md", "njk"], dir: { input: "src", layouts: "_layouts" } };
};
