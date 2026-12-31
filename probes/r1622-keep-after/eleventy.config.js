module.exports = (c) => {
  c.addFilter('show', () => '');
  c.on('eleventy.after', () => require('fs').writeFileSync('_site/k.txt', String(globalThis.K)));
  return { dir: { input: 'src', output: '_site' } };
};
