module.exports = (c) => {
  c.addTemplateFormats(['cust']); c.addExtension('cust', { compile: (s) => async () => `CUSTOM ${s}` });
  c.addPreprocessor('p', 'cust', (d, s) => `pre ${s}`);
  return { dir: { input: 'src' } };
};
