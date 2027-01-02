const fs = require('node:fs');
const path = require('node:path');
module.exports = (c) => {
  const load = () => ['a','b','c'].map((s) => ({ s }));
  const nav = load();
  c.on('eleventy.before', () => {});
  c.addGlobalData('nav', () => nav);
  c.addGlobalData('featured', () => nav.slice(0, 2));
  return { dir: { input: 'src' } };
};
