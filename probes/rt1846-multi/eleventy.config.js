const fs = require('node:fs');
const path = require('node:path');
module.exports = (c) => {
  let n, list;
  c.on('eleventy.before', () => { fs.mkdirSync('.cache',{recursive:true}); fs.writeFileSync('.cache/m.json','[3,1,2]'); list = [1,2,3]; });
  c.addGlobalData('made', () => { n = list.length; return JSON.parse(fs.readFileSync('.cache/m.json','utf8')); });
  c.addFilter('plus', (v) => v + n);
  return { dir: { input: 'src' } };
};
