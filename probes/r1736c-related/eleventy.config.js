module.exports = (c) => {
  c.addCollection('byUrl', (api) => api.getAll().reduce((map, page) => { map[page.url] = page; return map; }));
  c.addFilter('f', (v, u) => u.map((x) => v[x]).filter(Boolean).map((p) => p.data.title).join());
  return { dir: { input: 'src' } };
};
