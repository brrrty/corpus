const fs = require('fs');
const seen = (at) => console.log('AT', at, ['_site', '_site/public', '_site/static', '_site/static/img', '_site/deep/er', '_site/deep/er/est', '_site/one', '_site/two/three', '_site/img'].filter((p) => fs.existsSync(p)).join(' ') || 'nothing');
module.exports = (c) => {
  c.setTemplateFormats(['md', 'txt']); require('fs').rmSync('public', { recursive: true }); require('fs').rmSync('static', { recursive: true });
  c.addPreprocessor('p', 'md', () => { seen('preprocessor'); });
  c.addCollection('col', () => { seen('collection'); return []; });
  c.addShortcode('s', () => { seen('shortcode'); return ''; });
};
