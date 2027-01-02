const fs = require('node:fs');
const path = require('node:path');
module.exports = (c) => {
  const posts = ['a','b','c'].map((s) => ({ s }));
  c.on('eleventy.before', () => {});
  c.addGlobalData('posts', () => posts);
  c.addFilter('idx', (p) => posts.indexOf(p));
  c.addFilter('same', (p) => String(p === posts));
  return { dir: { input: 'src' } };
};
