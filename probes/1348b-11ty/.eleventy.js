module.exports = c => {
  c.addTemplate("s.11ty.js", "---js\n{ z: console.log(\"RAN\") }\n---\nmodule.exports = 1", {});
  return { templateFormats: ['md','njk','liquid','html','11ty.js','txt'], dir: { input: 'src' } };
};
