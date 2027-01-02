module.exports = c => {
  c.addTemplate("v.njk", "---js\n{ layout: \"j.11ty.js\" }\n---\nb", { layout: false });
  return { templateFormats: ['md','njk','liquid','html','11ty.js','txt'], dir: { input: 'src' } };
};
