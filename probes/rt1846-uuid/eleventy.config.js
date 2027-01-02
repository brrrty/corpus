const fs = require('node:fs');
const path = require('node:path');
module.exports = (c) => {
  let id;
  c.on('eleventy.before', () => { id = require('node:crypto').randomUUID(); });
  c.addGlobalData('id', () => id);
  c.addFilter('same', (v) => v === id ? 'same' : 'differs');
  return { dir: { input: 'src' } };
};
