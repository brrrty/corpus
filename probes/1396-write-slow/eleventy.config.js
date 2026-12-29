module.exports = (c) => {
  c.addFilter('names', (x) => Object.keys(x).join(','));
  c.addGlobalData('eleventyComputed.n', () => (d) => { if (!d.collections.one) return 0; const o = d.collections.one[0].data; (o.seen ||= []).push(d.page.fileSlug + d.page.outputFileExtension); return o.seen.length; });
  c.addTemplateFormats('foo');
  c.addExtension('foo', { outputFileExtension: 'css', getData: async () => { await new Promise((r) => setTimeout(r, 200)); return ({ eleventyComputed: { eleventyExcludeFromCollections: true } }); },  compileOptions: { permalink: () => (d) => `${d.page.filePathStem}.css` }, compile: (t) => () => t });

  return { dir: { input: 'src' } };
};
