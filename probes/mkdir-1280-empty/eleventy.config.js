const fs = require('fs');
const seen = (at) => console.log('AT', at, ['_site', '_site/public', '_site/sub', '_site/static', '_site/static/img', '_site/img'].filter((p) => fs.existsSync(p)).join(' ') || 'nothing');
module.exports = (c) => {
  seen('config');
  require('fs').mkdirSync('hollow', { recursive: true }); c.addPassthroughCopy({ hollow: 'img' });
  c.on('eleventy.before', () => seen('before'));
  c.addGlobalData('g', () => { seen('data'); return 1; });
  c.addGlobalData('eleventyComputed', { k: () => { seen('computed'); return 1; } });
  c.addPreprocessor('p', 'md', () => { seen('preprocessor'); });
  c.addCollection('col', () => { seen('collection'); return []; });
  c.addShortcode('album', (n) => { seen('shortcode'); try { if (!fs.existsSync('_site/' + n)) fs.mkdirSync('_site/' + n); console.log('MKDIR ok', n); } catch (e) { console.log('MKDIR', e.code, n); } return n; });
  c.addTransform('t', function (s) { seen('transform'); return s; });
};
