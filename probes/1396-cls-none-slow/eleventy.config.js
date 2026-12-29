module.exports = (c) => {
  c.addFilter('names', (x) => Object.keys(x).join(','));
  c.addTemplateFormats('bar');
  c.addExtension('bar', { compile: (t) => () => t });

  return { dir: { input: 'src' } };
};
