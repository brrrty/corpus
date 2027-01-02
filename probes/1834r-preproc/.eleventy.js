module.exports = c => {
  c.addPreprocessor('d', 'njk', (data, content) => { if (data.draft) return false; return content + '!' + data.z; });
  c.addTemplate('v.njk', '---js\n{ draft: true, z: 1 }\n---\nx', {});
  c.addTemplate('w.njk', '---js\n{ z: 2 }\n---\nx', {});
  return { templateFormats: ['md','njk','liquid','html','11ty.js'], dir: { input: 'src' } };
};
