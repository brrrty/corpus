module.exports = c => {
  c.setFrontMatterParsingOptions({ excerpt: true, excerpt_separator: '<!--x-->' });
  c.addTemplate("v.njk", "---js\n{ z: 1 }\n---\ntop<!--x-->rest {{ page.excerpt }}", {});
  return { templateFormats: ['md','njk','liquid','html','11ty.js','txt'], dir: { input: 'src' } };
};
