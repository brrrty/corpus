module.exports = (c) => {
  c.addTemplateFormats(['cust']); c.addExtension('cust', { compile: (s) => async () => `CUSTOM ${s}` });
  c.addTemplate('v.cust', '*{{ title }}*', { title: 'V', layout: 'base.njk', templateEngineOverride: 'njk' });
  c.addTemplate('w.md', '*{{ title }}*', { title: 'V', layout: 'base.njk', templateEngineOverride: '11ty.js,md' });
  return { dir: { input: 'src' } };
};
