module.exports = c => {
  c.addTemplate('v.njk', '---js\n{ o: { n: 0 }, f() { return ++this.n || 1; } }\n---\n{{ o.n }}', {});
  c.addTemplate('w.njk', '---js\n{ o: { n: 0 } }\n---\n{{ o.n }}', {});
  return { templateFormats: ['md','njk','liquid','html','11ty.js'], dir: { input: 'src' } };
};
