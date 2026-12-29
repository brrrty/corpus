module.exports = (c) => {
  c.addFilter('names', (x) => Object.keys(x).join(','));
  c.addTemplateFormats('bar');
  c.addExtension('bar', { compile: (t) => () => t });
  c.addTemplateFormats('11ty.jsx');
  c.addExtension('11ty.jsx', { key: '11ty.js' });

  return { dir: { input: 'src' } };
};
