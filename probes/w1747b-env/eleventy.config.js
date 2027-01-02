const fs = require('node:fs');
module.exports = (c) => {
  c.on('eleventy.before', () => { process.env.W1747 = 'set'; });
  c.addGlobalData('made', async () => process.env.W1747);
  c.addGlobalData('eleventyComputed.up', () => (d) => String(d.made).toUpperCase());
  return { dir: { input: 'src' } };
};
