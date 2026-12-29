module.exports = (c) => {
  c.addFilter('names', (x) => Object.keys(x).join(','));
  c.addCollection('zeta', (a) => a.getAll()); c.addCollection('alpha', (a) => a.getFilteredByTag('one'));
  c.addTemplateFormats('foo');
  c.addExtension('foo', { outputFileExtension: 'css', getData: async () => { await new Promise((r) => setTimeout(r, 200)); return ({ eleventyComputed: { eleventyExcludeFromCollections: true } }); },  compileOptions: { permalink: () => (d) => `${d.page.filePathStem}.css` }, compile: (t) => () => t });

  return { dir: { input: 'src' } };
};
