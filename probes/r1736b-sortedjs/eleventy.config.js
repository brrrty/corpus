module.exports = (c) => {
  c.addCollection('byUrl', (api) =>
    api.getAll().reduce((map, page) => { map[page.url] = page; return map; }));
  c.addCollection('later', (api) => api.getAllSorted().map((p) => Object.keys(p).filter((k) => k[0] === '/').length).join());
  return { dir: { input: 'src' } };
};
