module.exports = function (c) {
  c.addTemplate('_includes/bare.njk', '<bare>{{ content | safe }}{{ t }}{{ f }}</bare>', { t: 'data' });
  c.addTemplate('_includes/fm.njk', '---\nf: front\nlayout: disk.njk\n---\n<fm>{{ content | safe }}{{ f }}</fm>', {});
  c.addTemplate('_includes/top.njk', '<top>{{ content | safe }}</top>', {});
  c.addTemplate('_includes/sub/deep.liquid', '<deep>{{ content }}</deep>', {});
  c.addTemplate('_includes/md.md', '# h\n\n{{ content }}', {});
  c.addLayoutAlias('al', 'top.njk');
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
