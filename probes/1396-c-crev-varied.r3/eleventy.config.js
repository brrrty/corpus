module.exports = (c) => {
  let k = 0;
  c.addFilter('names', (x) => Object.keys(x).join(','));
  c.addFilter('first', (x) => x.all[0].url + Object.keys(x));
  c.addTemplateFormats('foo');
  c.addExtension('foo', { outputFileExtension: 'css', getData: async (p) => { await new Promise((r) => setTimeout(r, p.includes('a.foo') ? 200 : p.includes('m.foo') ? 100 : 0));  return { eleventyComputed: { eleventyExcludeFromCollections: true } }; }, compileOptions: { permalink: () => (d) => `${d.page.filePathStem}.css` }, compile: (t) => (d) => t + d.collections.all.reverse()[0].url });
  return { dir: { input: 'src' } };
};
