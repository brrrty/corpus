module.exports = c => {
  c.setFrontMatterParsingOptions({ engines: { yaml: (s) => ({ z: "P:" + s.trim() }) } });
  c.addTemplate('v.njk', '---\nz: VIRT\n---\n<v>{{ z }}</v>', {});
  return { templateFormats: ['md', 'njk', '11ty.js'], dir: { input: 'src' } };
};
