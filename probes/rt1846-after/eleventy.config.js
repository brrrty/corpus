const fs = require('node:fs');
const path = require('node:path');
module.exports = (c) => {
  let pages = 0;
  c.on('eleventy.before', () => { pages = 0; });
  c.addGlobalData('made', () => 'm');
  c.addTransform('t', function (s) { pages++; return s; });
  c.on('eleventy.after', ({ results }) => { fs.writeFileSync('_site/count.txt', results.length + ' ' + pages); });
  return { dir: { input: 'src' } };
};
