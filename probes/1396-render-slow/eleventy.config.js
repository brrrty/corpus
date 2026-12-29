module.exports = (c) => {
  c.addFilter('names', (x) => Object.keys(x).join(','));
  let k = 0; c.addShortcode('tick', () => String(++k));
  c.addTemplateFormats('foo');
  c.addExtension('foo', { outputFileExtension: 'css', getData: async () => { await new Promise((r) => setTimeout(r, 200)); return ({ eleventyComputed: { eleventyExcludeFromCollections: true } }); },  compileOptions: { permalink: () => (d) => `${d.page.filePathStem}.css` }, compile: (t) => () => t + ++k });

  return { dir: { input: 'src' } };
};
