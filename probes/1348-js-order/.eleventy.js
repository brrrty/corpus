module.exports = c => {
  c.addTemplate('_includes/l.njk', '---js\n{ nl: (process.n = (process.n || 0) + 1) }\n---\n<l>{{ nl }} {{ content | safe }}</l>', {});
  c.addTemplate('b.njk', '---js\n{ nv: (process.n = (process.n || 0) + 1), layout: "l.njk" }\n---\nvirt {{ nv }}', {});
  return { templateFormats: ['md', 'njk', '11ty.js'], dir: { input: 'src' } };
};
