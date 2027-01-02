module.exports = c => {
  c.addTemplate('v.njk', '---js\nconst who = typeof page === "undefined" ? "none" : page.inputPath;\nconst k = [1, { a: who }];\n---\n{{ who }} {{ k | dump | safe }}', {});
  return { templateFormats: ['md','njk','liquid','html','11ty.js'], dir: { input: 'src' } };
};
