module.exports = (c) => {
  let k = 0;
  c.addFilter('names', (x) => Object.keys(x).join(','));

  c.addTemplateFormats('foo');
  c.addExtension('foo', { outputFileExtension: 'css', getData: async (p) => { await new Promise((r) => setTimeout(r, p.includes('a.foo') ? 200 : p.includes('m.foo') ? 100 : 0)); await new Promise((r) => require('crypto').pbkdf2('a', 'b', 200000, 64, 'sha512', r)); await Promise.all(['p.md','q.md','r.md','index.njk'].map((f) => require('fs').promises.readFile('src/' + f))); return { eleventyComputed: { eleventyExcludeFromCollections: true } }; }, compileOptions: { permalink: () => (d) => `${d.page.filePathStem}.css` }, compile: (t) => (d) => t });
  return { dir: { input: 'src' } };
};
