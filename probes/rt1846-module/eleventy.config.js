const fs = require('node:fs');
const path = require('node:path');
module.exports = (c) => {
  const s = require('./store.js');
  c.on('eleventy.before', () => { s.set('set'); });
  c.addGlobalData('made', () => s.get());
  c.addFilter('now', () => s.get());
  return { dir: { input: 'src' } };
};
