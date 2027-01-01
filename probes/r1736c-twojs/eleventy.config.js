module.exports = (c) => {
  c.addCollection('byUrl', (api) => api.getAll().reduce((map, page) => { map[page.url] = page; return map; }));
  c.addCollection('again', (api) => api.getAll().reduce((map, page) => { map[page.url] = page; return map; }));
  return { dir: { input: 'src' } };
};
