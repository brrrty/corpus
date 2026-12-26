module.exports = (c) => {
  c.addTemplateFormats(['cust']); c.addExtension('cust', { compile: (s) => async () => `CUSTOM ${s}` });
  c.addExtension('njk', { compile: (s) => async () => `MYNJK ${s}` });
  return { dir: { input: 'src' } };
};
