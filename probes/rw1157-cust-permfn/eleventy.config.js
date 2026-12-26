module.exports = (c) => {
  c.addTemplateFormats(['cust']); c.addExtension('cust', { compile: (s) => async () => `CUSTOM ${s}` });
  return { dir: { input: 'src' } };
};
