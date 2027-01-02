const fs = require('node:fs');
module.exports = (c) => {
  c.ignores.add('src/skip.njk');
  c.on('eleventy.before', () => { c.ignores.delete('src/skip.njk'); });
  c.addGlobalData('made', () => 'm');
  return { dir: { input: 'src' } };
};
