module.exports = (c) => {
  c.addTemplateFormats(['sk']); c.addExtension('sk', { compile: (s, p) => p.includes('_a') ? undefined : async () => `X ${s}` });
  return { dir: { input: 'src' } };
};
