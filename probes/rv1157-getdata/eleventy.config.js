module.exports = (c) => {
  c.addTemplateFormats(['gd']); c.addExtension('gd', { getData: async () => ({ extra: 'E' }), compile: (s) => async () => `X ${s}` });
  return { dir: { input: 'src' } };
};
