const fs = require('node:fs');
const path = require('node:path');
module.exports = (c) => {
  c.addPlugin((c, o) => { const m = new Map(); c.on('eleventy.before', async ({ dir }) => { m.clear(); m.set('in', dir.input); }); c.addGlobalData('pl', () => ({ in: m.get('in'), size: m.size, o })); c.addShortcode('m', () => m.get('in')); }, { a: 1 });
  c.addGlobalData('eleventyComputed', () => ({ u: (d) => d.title + d.pl.size }));
  return { dir: { input: 'src' } };
};
