module.exports = (c) => {
  c.addTemplateFormats(['cust']); c.addExtension('cust', { compile: (s) => async () => `CUSTOM ${s}` });
  c.setFrontMatterParsingOptions({ excerpt: true });
  return { dir: { input: 'src' } };
};
