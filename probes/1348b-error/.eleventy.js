module.exports = c => {
  c.addTemplate("v.njk", "---js\n{ z: nope }\n---\nb", {});
  return { templateFormats: ['md','njk','liquid','html','11ty.js','txt'], dir: { input: 'src' } };
};
