const fs = require('node:fs');
const path = require('node:path');
module.exports = (c) => {
  c.on('eleventy.before', () => { fs.rmSync('_site',{recursive:true,force:true}); });
  c.addGlobalData('made', () => fs.existsSync('_site/p0/index.html'));
  c.addFilter('up', (v) => String(v).toUpperCase());
  return { dir: { input: 'src' } };
};
