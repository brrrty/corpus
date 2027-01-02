const fs = require('node:fs');
const path = require('node:path');
module.exports = (c) => {
  const d = new Date(0);
  c.on('eleventy.before', () => {});
  c.addGlobalData('d', d);
  c.addGlobalData('e', () => d);
  c.addGlobalData('f', () => ({ d }));
  return { dir: { input: 'src' } };
};
