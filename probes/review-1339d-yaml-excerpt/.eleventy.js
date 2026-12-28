module.exports = c => {
  c.setFrontMatterParsingOptions({ excerpt: true, engines: { yaml: s => ({ z: "P:" + s.trim() }) } });
  c.addTemplate('_includes/l.njk','<v>{{ content | safe }}{{ z }}</v>',{});
  c.addTemplate('_includes/e.njk','---\nz: E\n---\nex\n---\n<e>{{ content | safe }}{{ z }}</e>',{});
  return {templateFormats:['md','njk'],dir:{input:'src'}};
};
