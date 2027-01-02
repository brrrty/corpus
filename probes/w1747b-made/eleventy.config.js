const fs = require('node:fs');
module.exports = (c) => {
  c.on('eleventy.before', async () => { fs.writeFileSync('made.json', '["a","b"]'); });
  c.addGlobalData('made', () => JSON.parse(fs.readFileSync('made.json', 'utf8')));
  return { dir: { input: 'src' } };
};
