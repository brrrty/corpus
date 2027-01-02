module.exports = c => {
  c.setFrontMatterParsingOptions({ engines: { yaml: s => ({ z: 'P' + s.length }) } });
  c.addTemplate('v.njk', 'x{{ z }}', {});
  c.addTemplate('w.njk', '---\n---\nx{{ z }}', {});
  c.addTemplate('u.njk', '---\n\n---\nx{{ z }}', {});
  c.addTemplate('t.njk', '---yaml\nq: 1\n---\nx{{ z }}', {});
  c.addTemplate('s.njk', '---json\n{"z": 1}\n---\nx{{ z }}', {});
  return { templateFormats: ['md','njk','liquid','html','11ty.js'], dir: { input: 'src' } };
};
