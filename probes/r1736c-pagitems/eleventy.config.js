module.exports = (c) => {
  c.addCollection('byUrl', (api) => api.getAll().reduce((map, page) => { map[page.url] = page; return map; }));
  c.addFilter('f', (v) => Object.keys(v).filter((k) => k[0] === '/').length);
  return { dir: { input: 'src' } };
};
