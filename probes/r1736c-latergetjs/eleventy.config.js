module.exports = (c) => {
  c.addCollection('byUrl', (api) => api.getAll().reduce((map, page) => { map[page.url] = page; return map; }));
  c.addCollection('later', (api) => api.getAll().map((p) => p['/c/'] ? p['/c/'].data.title : '-').join());
  return { dir: { input: 'src' } };
};
