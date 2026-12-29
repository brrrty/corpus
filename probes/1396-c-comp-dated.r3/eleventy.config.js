module.exports = (c) => {
  let k = 0;
  c.addFilter('names', (x) => Object.keys(x).join(','));
  c.addGlobalData('eleventyComputed.n', () => (d) => Object.keys(d.collections).join());
  c.addTemplateFormats('foo');
  c.addExtension('foo', { outputFileExtension: 'css', getData: async (p) => {   return { eleventyComputed: { eleventyExcludeFromCollections: true } }; }, compileOptions: { permalink: () => (d) => `${d.page.filePathStem}.css` }, compile: (t) => (d) => t + d.n });
  return { dir: { input: 'src' } };
};
