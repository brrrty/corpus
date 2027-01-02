module.exports = c => {
  c.addTemplate('z.njk', '---js\n{ n: (process.n = (process.n || 0) + 1) }\n---\n{{ n }}', {});
  c.addTemplate('b/c.njk', '---js\n{ n: (process.n = (process.n || 0) + 1) }\n---\n{{ n }}', {});
  c.addTemplate('a2.njk', '---js\n{ n: (process.n = (process.n || 0) + 1) }\n---\n{{ n }}', {});
  c.addTemplate('b.liquid', '---js\n{ n: (process.n = (process.n || 0) + 1) }\n---\n{{ n }}', {});
  return { templateFormats: ['md','njk','liquid','html','11ty.js'], dir: { input: 'src' } };
};
