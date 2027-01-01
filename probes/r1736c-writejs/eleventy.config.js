module.exports = (c) => {
  c.addCollection('byUrl', (api) => api.getAll().reduce((map, page) => { map[page.url] = page; return map; }));
  c.addCollection('w', (api) => { const l = api.getAll(); l.forEach((p) => { p.data.seen = p.url; }); return l; });
  return { dir: { input: 'src' } };
};
