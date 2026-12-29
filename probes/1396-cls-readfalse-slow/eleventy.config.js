module.exports = (c) => {
  c.addFilter('names', (x) => Object.keys(x).join(','));
  c.addTemplateFormats('bar');
  c.addExtension('bar', { compile: (t) => () => t });
  c.addTemplateFormats('foo');
  c.addExtension('foo', { outputFileExtension: 'css', getData: async () => { await new Promise((r) => setTimeout(r, 200)); return ({ eleventyComputed: { eleventyExcludeFromCollections: true } }); }, read: false, compileOptions: { permalink: () => (d) => `${d.page.filePathStem}.css` }, compile: () => () => 'x{}' });

  return { dir: { input: 'src' } };
};
