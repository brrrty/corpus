module.exports = c => {
  c.addTemplate('v.md', '---\nlayout: j.11ty.js\ntitle: T\n---\n# hi', {});
  return { templateFormats: ['md','njk','liquid','html','11ty.js'], dir: { input: 'src' } };
};
