const fs = require('node:fs');
const path = require('node:path');
module.exports = (c) => {
  let builds = 0;
  c.on('eleventy.before', () => { builds++; });
  c.addGlobalData('builds', () => builds);
  c.addShortcode('b', () => String(builds));
  c.addTransform('t', (s) => s + '|' + builds);
  return { dir: { input: 'src' } };
};
