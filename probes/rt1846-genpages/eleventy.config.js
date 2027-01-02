const fs = require('node:fs');
const path = require('node:path');
module.exports = (c) => {
  c.on('eleventy.before', () => { for (let i = 0; i < 5; i++) fs.writeFileSync(`src/g${i}.njk`, `g${i} {{ made | length }}`); });
  c.addGlobalData('made', () => fs.readdirSync('src').filter((f) => /^g\d/.test(f)));
  c.addFilter('up', (v) => String(v).toUpperCase());
  return { dir: { input: 'src' } };
};
