module.exports = c => {
  c.setFrontMatterParsingOptions({ engines: { yaml: s => { throw new Error('bad ' + s.trim()) } } });
  c.addTemplate('v.njk', '---\nz: 1\n---\nx{{ z }}', {});
  return { templateFormats: ['md','njk','liquid','html','11ty.js'], dir: { input: 'src' } };
};
