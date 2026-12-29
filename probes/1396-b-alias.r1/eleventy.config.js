module.exports = (c) => {
  c.addFilter('names', (x) => Object.keys(x).join(','));
  c.addTemplateFormats('bar');
  c.addExtension('bar', { compile: (t) => () => t });
  c.addTemplateFormats('foo.js');
  c.addExtension('foo.js', { key: '11ty.js' });

  return { dir: { input: 'src' } };
};
