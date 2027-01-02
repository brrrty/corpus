module.exports = c => {
  c.addTemplate('d/v.md', '---js\n{ layout: "j.11ty.js", title: "T" }\n---\n# hi', {});
  c.addTemplate('d/w.md', '---js\n{ title: "W" }\n---\n# hi', {});
  c.addTemplate('d/x.md', '---js\n{ layout: "j.11ty.js", title: "X" }\n---\n# hi', { layout: 'k.njk' });
  c.addTemplate('d/y.md', '---js\n{ layout: "j.11ty.js", title: "Y" }\n---\n# hi', { layout: '' });
  c.addTemplate('d/z.md', '---js\n{ layout: null, title: "Z" }\n---\n# hi', {});
  return { templateFormats: ['md','njk','liquid','html','11ty.js'], dir: { input: 'src' } };
};
