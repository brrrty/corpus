module.exports = (c) => {
  c.addFilter('names', (x) => Object.keys(x).join(','));
  c.addGlobalData('eleventyComputed.n', () => (d) => { const l = d.collections.all.find((x) => x.data.keep); if (!l) return 0; (l.data.seen ||= []).push(d.page.inputPath); return 1; });
  c.addTemplateFormats('foo');
  c.addExtension('foo', { outputFileExtension: 'css', getData: async (inputPath) => {  return ({ eleventyComputed: { eleventyExcludeFromCollections: true } }); },  compileOptions: { permalink: () => (d) => `${d.page.filePathStem}.css` }, compile: (t) => (d) => t + d.n });

  return { dir: { input: 'src' } };
};
