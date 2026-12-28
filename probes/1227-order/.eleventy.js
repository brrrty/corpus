module.exports = function (c) {
  c.addTemplate('_includes/x.njk', 'virtual-x:{{ content | safe }}', {});
  c.addTemplate('_includes/y.md', 'virtual-y:{{ content }}', {});
  c.addTemplate('_includes/both.njk', '---\na: front\nb: front\n---\n{{ a }} {{ b }} {{ content | safe }}', { b: 'object' });
  c.addTemplate('z.md', '---\nlayout: both.njk\n---\nz', {});
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
