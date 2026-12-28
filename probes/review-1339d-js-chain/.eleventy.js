module.exports = c => {
  c.addTemplate('_includes/l.njk','---js\n{ layout: "top.njk", z: "VIRT" }\n---\n<v>{{ content | safe }}{{ z }}{{ w }}</v>',{ w: "obj" });
  return {templateFormats:['md','njk'],dir:{input:'src'}};
};
