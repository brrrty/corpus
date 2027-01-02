module.exports = c => {
  c.setFrontMatterParsingOptions({ engines: { yaml: s => ({ layout: s.trim(), title: 'T' }) } });
  c.addTemplate('v.njk', '---\nj.11ty.js\n---\nx', {});
  c.addTemplate('w.njk', '---\nk.njk\n---\nx', {});
  return { templateFormats: ['md','njk','liquid','html','11ty.js'], dir: { input: 'src' } };
};
