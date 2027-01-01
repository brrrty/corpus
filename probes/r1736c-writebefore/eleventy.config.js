module.exports = (c) => {
  c.addCollection('w', (api) => { const l = api.getAll(); l.forEach((p) => { p.year = 7; }); return l; });
  c.addCollection('byUrl', (api) => api.getAll().reduce((map, page) => { map[page.url] = page; return map; }));
  return { dir: { input: 'src' } };
};
