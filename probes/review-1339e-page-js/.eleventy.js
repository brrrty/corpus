module.exports = c => {
  c.addTemplate('v.njk', '---js\n{ z: "VIRT" }\n---\n<v>{{ z }}</v>', {});
  return { templateFormats: ['md', 'njk'], dir: { input: 'src' } };
};
