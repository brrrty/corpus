module.exports = (c) => {
  c.addCollection('byUrl', (api) => api.getAll().reduce((map, page) => { map[page.url] = page; return map; }));
  c.addFilter('keys', (m) => Object.keys(m).join());
  c.addFilter('pick', (m, u) => m[u] && m[u].data.title);
  c.addCollection('sorted', (api) => api.getFilteredByGlob('src/*.md').sort((a,b)=>a.url<b.url?-1:1));
  return { dir: { input: 'src' } };
};
