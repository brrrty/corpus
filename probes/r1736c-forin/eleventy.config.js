module.exports = (c) => {
  c.addCollection('byUrl', (api) => api.getAll().reduce((map, page) => { map[page.url] = page; return map; }));
  c.addFilter('f', (v) => v.map((p) => { let n = 0; for (const k in p) if (k[0] === '/') n++; return n; }).join());
  return { dir: { input: 'src' } };
};
