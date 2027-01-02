module.exports = c => {
  c.addTemplate('v.njk', '---js\n{ n: (process.n = (process.n || 0) + 1) }\n---\n{{ n }}', {});
  return { templateFormats: ['md','njk','liquid','html','11ty.js'], dir: { input: 'src', includes: '.' } };
};
