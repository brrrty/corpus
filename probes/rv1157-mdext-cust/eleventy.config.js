module.exports = (c) => {
  c.addTemplateFormats(['cust']); c.addExtension('cust', { compile: (s) => async () => `CUSTOM ${s}` });
  c.addExtension('md', { compile: (s) => async () => `MYMD ${s}` });
  return { dir: { input: 'src' } };
};
