const fs = require('node:fs');
const path = require('node:path');
module.exports = (c) => {
  let posts;
  c.on('eleventy.before', async () => { posts = ['a','b','c'].map((s) => ({ s })); });
  c.addGlobalData('posts', () => posts);
  c.addFilter('idx', (p) => posts.indexOf(p));

  return { dir: { input: 'src' } };
};
