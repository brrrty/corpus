const fs = require('fs');
const seen = (at) => console.log('AT', at, ['_site', '_site/public', '_site/static', '_site/static/img', '_site/deep/er', '_site/deep/er/est', '_site/one', '_site/two/three', '_site/img'].filter((p) => fs.existsSync(p)).join(' ') || 'nothing');
module.exports = (c) => {
  c.addPassthroughCopy('public'); c.addPassthroughCopy('static/img'); c.addPassthroughCopy({ 'public/a.txt': 'one/a.txt' }); c.addPassthroughCopy({ 'public/sub': 'two/three/sub' }); c.addPassthroughCopy('deep/er/est/d.txt');
  c.addPreprocessor('p', 'md', () => { seen('preprocessor'); });
  c.addCollection('col', () => { seen('collection'); return []; });
  c.addShortcode('s', () => { seen('shortcode'); return ''; });
};
