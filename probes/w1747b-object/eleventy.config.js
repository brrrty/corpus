const fs = require('node:fs');
module.exports = (c) => {
  const o = { v: 1, in: { v: 1 } };
  c.addGlobalData('o', o);
  c.on('eleventy.before', () => { o.v = 2; o.in.v = 2; });
  c.addGlobalData('made', () => 'm');
  return { dir: { input: 'src' } };
};
