const fs = require('node:fs');
const path = require('node:path');
module.exports = (c) => {
  const list = ['a'];
  c.addGlobalData('list', list);
  c.on('eleventy.before', () => { list.push('b'); });
  c.addGlobalData('made', () => 'm');

  return { dir: { input: 'src' } };
};
