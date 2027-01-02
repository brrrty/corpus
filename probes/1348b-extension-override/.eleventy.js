module.exports = c => {
  c.addExtension('txt', { compile: (s) => (d) => '<t>' + d.z + '|' + s + '</t>' });
  c.addTemplate("v.njk", "---js\n{ templateEngineOverride: \"txt\", z: \"EXT\" }\n---\nbody", {});
  return { templateFormats: ['md','njk','liquid','html','11ty.js','txt'], dir: { input: 'src' } };
};
