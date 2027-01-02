const fs = require('node:fs');
const path = require('node:path');
module.exports = (c) => {
  const o = { v: 1 };
  c.on('eleventy.before', () => {});
  c.addGlobalData('a', o);
  c.addGlobalData('l', [o]);
  c.addGlobalData('b', () => o);
  c.addGlobalData('m', () => [o]);
  c.addFilter('eq', (x, y) => String(x === y));
  return { dir: { input: 'src' } };
};
