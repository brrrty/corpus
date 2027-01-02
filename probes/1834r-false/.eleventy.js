module.exports = c => {
  c.addTemplate('v.njk', '---js\n{ permalink: false, tags: ["t"], z: "Q" }\n---\nx', {});
  return { templateFormats: ['md','njk','liquid','html','11ty.js'], dir: { input: 'src' } };
};
