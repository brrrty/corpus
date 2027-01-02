const fs = require('node:fs');
const path = require('node:path');
module.exports = (c) => {
  const load = () => ['a','b','c'].map((s) => ({ s }));
  const nav = load();
  c.on('eleventy.before', () => {});
  c.addGlobalData('nav', nav);
  c.addGlobalData('current', nav[1]);
  c.addGlobalData('year', () => 2027);
  return { dir: { input: 'src' } };
};
