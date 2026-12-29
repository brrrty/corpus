module.exports = (c) => {
  c.addFilter('names', (x) => Object.keys(x).join(','));
  c.addTemplateFormats('bar');
  c.addExtension('bar', { compile: (t) => () => t });
  c.addTemplateFormats('foo');
  c.addExtension('foo', { outputFileExtension: 'css', getData: async () => { await new Promise((r) => setTimeout(r, 200)); return ({ eleventyComputed: { eleventyExcludeFromCollections: true } }); },  compileOptions: { permalink: () => (d) => `${d.page.filePathStem}.css` }, compile: (t) => () => t });

  return { dir: { input: 'src' } };
};
