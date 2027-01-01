module.exports = (c) => {
  c.addCollection('early', (api) => api.getAll().map((p) => Object.keys(p).length).join());
  c.addCollection('byUrl', (api) => api.getAll().reduce((map, page) => { map[page.url] = page; return map; }));
  return { dir: { input: 'src' } };
};
