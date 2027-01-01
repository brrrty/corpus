module.exports = (c) => {
  c.addCollection('byUrl', (api) => api.getAll().reduce((map, page) => { map[page.url] = page; return map; }));
  c.addCollection('later', (api) => api.getFilteredByTag('post').map((p) => ('/c/' in p) + ':' + Object.keys(p).length).join());
  return { dir: { input: 'src' } };
};
