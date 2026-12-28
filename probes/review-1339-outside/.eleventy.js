module.exports = function (c) {
  c.addTemplate('../_inc/l.njk', '<b>{{ content | safe }}</b>', {});
  c.addTemplate('v.md', 'virtual', { layout: 'l.njk' });
  return { templateFormats: ['md', 'njk'], dir: { input: 'src', includes: '../_inc' } };
};
