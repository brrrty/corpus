const fs = require('node:fs');
module.exports = (c) => {
  const list = [[1], [2]];
  c.on('eleventy.before', () => { list[1].push(3); });
  c.addGlobalData('made', () => { const one = ['x']; return { a: one, b: one, c: [one, list[1]] }; });
  c.addGlobalData('last', [['z']]);
  c.addFilter('up', (s) => String(s).toUpperCase());
  return { dir: { input: 'src' } };
};
