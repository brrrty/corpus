module.exports = c => {
  c.addTemplate("v.njk", "---js\n{ templateEngineOverride: \"md\", z: 1 }\n---\n# {{ z }}", {});
  return { templateFormats: ['md','njk','liquid','html','11ty.js','txt'], dir: { input: 'src' } };
};
