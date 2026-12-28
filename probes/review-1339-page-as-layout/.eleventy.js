module.exports = function (c) {
  c.addTemplate('page.njk', '<b>{{ content | safe }}</b>', {});
  c.addTemplate('v.md', 'virtual', { layout: '../page.njk' });
  return { templateFormats: ['md', 'njk'], dir: { input: 'src' } };
};
