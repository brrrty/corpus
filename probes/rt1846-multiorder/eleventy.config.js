const fs = require('node:fs');
const path = require('node:path');
module.exports = (c) => {
  let n, k = 0;
  c.on('eleventy.before', () => { n = 5; });
  c.addGlobalData('made', () => n * 2);
  c.addFilter('plus', (v) => v + n);
  c.addFilter('seen', (s) => { k++; return s + n; });
  c.addFilter('first', function (s) { return s + (k > 0 ? 'later' : 'later'); });
  return { dir: { input: 'src' } };
};
