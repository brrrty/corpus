const fs = require('node:fs');
const path = require('node:path');
module.exports = (c) => {
  const load = () => ['a','b','c'].map((s) => ({ s }));
  const nav = load();
  c.on('eleventy.before', () => {});
  c.addGlobalData('site', () => ({ nav, current: nav[1], first: [nav[0]] }));
  return { dir: { input: 'src' } };
};
