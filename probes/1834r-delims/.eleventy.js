module.exports = c => {
  c.setFrontMatterParsingOptions({ delimiters: '~~~' });
  c.addTemplate('v.njk', '~~~js\n{ z: 1 }\n~~~\nx{{ z }}', {});
  c.addTemplate('w.njk', '---js\n{ z: 1 }\n---\nx{{ z }}', {});
  return { templateFormats: ['md','njk','liquid','html','11ty.js'], dir: { input: 'src' } };
};
