module.exports = (c) => {
  let k = 0;
  c.addFilter('names', (x) => Object.keys(x).join(','));

  c.addTemplateFormats('foo');
  c.addExtension('foo', { outputFileExtension: 'css', getData: async (p) => {  const e = Date.now() + 60; while (Date.now() < e); return { eleventyComputed: { eleventyExcludeFromCollections: true } }; }, compileOptions: { permalink: () => (d) => `${d.page.filePathStem}.css` }, compile: (t) => (d) => t });
  return { dir: { input: 'src' } };
};
