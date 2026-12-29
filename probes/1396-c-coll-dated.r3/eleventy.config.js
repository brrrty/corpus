module.exports = (c) => {
  let k = 0;
  c.addFilter('names', (x) => Object.keys(x).join(','));
  c.addCollection('mine', (a) => { k++; return a.getAll().map((i) => i.inputPath + k); });
  c.addCollection('yours', (a) => { k++; return a.getAll().map((i) => i.inputPath + k); });
  c.addTemplateFormats('foo');
  c.addExtension('foo', { outputFileExtension: 'css', getData: async (p) => {   return { eleventyComputed: { eleventyExcludeFromCollections: true } }; }, compileOptions: { permalink: () => (d) => `${d.page.filePathStem}.css` }, compile: (t) => (d) => t });
  return { dir: { input: 'src' } };
};
