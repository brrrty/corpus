module.exports = (c) => {
  c.addFilter('names', (x) => Object.keys(x).join(','));
  let k = 0; c.addGlobalData('eleventyComputed.n', () => (d) => { d.collections.all.length; return ++k; });
  c.addTemplateFormats('foo');
  c.addExtension('foo', { outputFileExtension: 'css', getData: async () => { await new Promise((r) => setTimeout(r, 200)); return ({ eleventyComputed: { eleventyExcludeFromCollections: true } }); },  compileOptions: { permalink: () => (d) => `${d.page.filePathStem}.css` }, compile: (t) => (d) => t + d.n });

  return { dir: { input: 'src' } };
};
