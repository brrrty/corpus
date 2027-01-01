module.exports = (c) => {
  c.addCollection('byUrl', (api) => api.getAll().reduce((map, page) => { map[page.url] = page; return map; }));
  c.addFilter('keys', (m) => Object.keys(m).join());
  c.addFilter('pick', (m, u) => m[u] && m[u].data.title);
  
  return { dir: { input: 'src' } };
};
