module.exports = (c) => {
  c.addTemplateFormats(['xx']); c.addExtension('xx', { outputFileExtension: 'xml', compile: (s) => async () => `X ${s}` });
  return { dir: { input: 'src' } };
};
