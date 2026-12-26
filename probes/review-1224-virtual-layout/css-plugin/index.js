module.exports = (c) => { c.addTemplate('_includes/l.njk', '<b>{{ content | safe }}</b>', {}); c.addTemplate('v.md', 'virtual', { layout: 'l.njk' }); };
