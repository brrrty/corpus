module.exports = function (c) {
  c.addTemplate('v.md', 'virtual', { layout: 'l.njk' });
  c.addTemplate('sub/w.md', 'sub virtual', {});
  c.addTemplate('l.njk', '<b>{{ content | safe }}</b>', { permalink: false });
  return { templateFormats: ['md', 'njk'], dir: { input: 'src', includes: ".." } };
};
