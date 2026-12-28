module.exports = function (c) {
  c.addTemplate('_includes/o.html', '{% set q = 1 %}<b>{{ content | safe }}{{ q }}{{ k.b }}{{ k.c }}</b>', { templateEngineOverride: 'njk', k: { c: 2 } });
  c.addTemplate('_includes/tag.njk', '---\nk:\n  b: 1\ntags: fromfm\n---\n<i>{{ content | safe }}{{ k.b }}{{ k.c }}{{ collections.t | length }}{{ collections.all | length }}</i>', { tags: 't', k: { c: 2 } });
  c.addTemplate('v.md', 'virtual', { layout: 'o.html' });
  c.addTemplate('w.md', 'virtual', { layout: 'tag.njk' });
  return { templateFormats: ['md', 'njk'], dir: { input: 'src' } };
};
