module.exports = (c) => {
  c.addCollection('byUrl', (api) => api.getAll().reduce((map, page) => { map[page.url] = page; return map; }));
  c.addFilter('f', (v, k) => v.filter((p) => k in p).map((p) => p.url).join());
  return { dir: { input: 'src' } };
};
