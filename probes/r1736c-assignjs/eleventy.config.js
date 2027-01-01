module.exports = (c) => {
  c.addCollection('byUrl', (api) => api.getAll().reduce((map, page) => { map[page.url] = page; return map; }));
  c.addFilter('f', (v) => v.map((p) => Object.keys(Object.assign({}, p)).filter((k) => k[0] === '/').length).join());
  return { dir: { input: 'src' } };
};
