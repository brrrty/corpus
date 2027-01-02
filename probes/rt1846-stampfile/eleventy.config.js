const fs = require('node:fs');
const path = require('node:path');
module.exports = (c) => {
  let t;
  c.on('eleventy.before', () => { t = Date.now(); fs.writeFileSync('stamp.json', JSON.stringify({ t })); });
  c.addGlobalData('stamp', () => JSON.parse(fs.readFileSync('stamp.json','utf8')).t);
  c.addFilter('same', (v) => v === t ? 'same' : 'differs');
  return { dir: { input: 'src' } };
};
