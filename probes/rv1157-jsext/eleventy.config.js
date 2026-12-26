module.exports = (c) => {
  c.addTemplateFormats(['tsx']); c.addExtension('tsx', { key: '11ty.js' });
  return { dir: { input: 'src' } };
};
