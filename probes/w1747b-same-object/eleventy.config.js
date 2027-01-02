const fs = require('node:fs');
module.exports = (c) => {
  const o = { v: 1 };
  c.addGlobalData('o', o);
  c.addGlobalData('p', () => o);
  c.on('eleventy.before', () => { o.v = 2; });
  return { dir: { input: 'src' } };
};
