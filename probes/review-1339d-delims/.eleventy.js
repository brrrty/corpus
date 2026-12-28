module.exports = c => {
  c.setFrontMatterParsingOptions({ delimiters: "~~~" });
  c.addTemplate('_includes/l.njk','~~~js\n{ z: "VIRT" }\n~~~\n<v>{{ content | safe }}{{ z }}</v>',{});
  return {templateFormats:['md','njk'],dir:{input:'src'}};
};
