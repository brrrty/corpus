module.exports = c => {
  c.addTemplate('v.webc', '---js\n{ z: console.log("RAN") }\n---\nx', {});
  c.addTemplate('_includes/p.njk', 'inc', {});
  return { templateFormats: ['md','njk','liquid','html','11ty.js'], dir: { input: 'src' } };
};
