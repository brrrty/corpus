module.exports = (c) => {
  c.addTemplateFormats(['cust']); c.addExtension('cust', { compile: (s) => async () => `CUSTOM ${s}` });
  c.addTransform('t', function (s) { return s + this.page.templateSyntax + this.page.inputPath; });
  return { dir: { input: 'src' } };
};
