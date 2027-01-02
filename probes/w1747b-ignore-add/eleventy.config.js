const fs = require('node:fs');
module.exports = (c) => {
  c.on('eleventy.before', () => { c.ignores.add('src/skip.njk'); });
  c.addGlobalData('made', () => 'm');
  return { dir: { input: 'src' } };
};
