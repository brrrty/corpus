module.exports = (c) => {
  c.addCollection('byUrl', (api) => api.getAll().reduce((map, page) => { map[page.url] = page; return map; }));
  c.addFilter('f', (v) => v.map((p) => p.hasOwnProperty('/a/')).join());
  return { dir: { input: 'src' } };
};
