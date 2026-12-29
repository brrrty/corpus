module.exports = (c) => {
  c.addFilter('names', (x) => Object.keys(x).join(','));
  let k = 0; c.addGlobalData('eleventyComputed.n', () => (d) => { d.collections.all.length; return ++k; });
  c.addTemplateFormats('foo');
  c.addExtension('foo', { outputFileExtension: 'css', getData: async (inputPath) => { await new Promise((r) => setTimeout(r, inputPath.includes('a.foo') ? 200 : inputPath.includes('m.foo') ? 100 : 0));  return ({ eleventyComputed: { eleventyExcludeFromCollections: true } }); },  compileOptions: { permalink: () => (d) => `${d.page.filePathStem}.css` }, compile: (t) => (d) => t + d.n });

  return { dir: { input: 'src' } };
};
