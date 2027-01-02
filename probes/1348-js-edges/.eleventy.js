module.exports = c => {
  c.addTemplate('_includes/l.njk', '---js\n{ lz: "L" }\n---\n<l>{{ lz }}|{{ content | safe }}</l>', {});
  c.addTemplate('v.njk', '---js\n{ layout: "l.njk", permalink: "p/vee.html", tags: "t", z: "VIRT", w: "front", f: () => "F" }\n---\n{{ z }}|{{ w }}|{{ f() }}', { w: 'object' });
  c.addTemplate('m.md', '---js\n{ layout: "j.11ty.js", title: "T" }\n---\n# {{ title }}', {});
  c.addTemplate('y.md', '---\nlayout: j.11ty.js\ntitle: Y\n---\nyy', {});
  c.addTemplate('o.md', 'obj', { layout: 'j.11ty.js', title: 'O' });
  c.addTemplate('s.11ty.js', '---js\n{ z: 1 }\n---\nmodule.exports = 1', {});
  return { templateFormats: ['md', 'njk', '11ty.js'], dir: { input: 'src' } };
};
