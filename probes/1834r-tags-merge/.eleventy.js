module.exports = c => {
  c.addTemplate('d/v.njk', '---js\n{ tags: ["f"], o: { a: 1, b: 1 } }\n---\n{{ tags | dump | safe }} {{ o | dump | safe }}', { tags: ['obj'], o: { b: 2 } });
  return { templateFormats: ['md','njk','liquid','html','11ty.js'], dir: { input: 'src' } };
};
