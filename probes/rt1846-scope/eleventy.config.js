const fs = require('node:fs');
const path = require('node:path');
module.exports = (c) => {
  const site = { title: 'T', tags: ['a'] };
  c.addGlobalData('site', site);
  c.on('eleventy.before', () => { site.tags.push('b'); });
  c.addGlobalData('copy', () => ({ ...site, n: site.tags.length }));
  c.addFilter('tags', () => site.tags.join());
  c.addCollection('all2', (a) => a.getAll());
  return { dir: { input: 'src' } };
};
