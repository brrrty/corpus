module.exports = (c) => {
  c.addCollection('menu', (api) => api.getAll().filter((p) => p.data.menu));
  c.addCollection('cut', (api) => api.getAll().filter((p) => p.data.menu).slice(1, 4));
  const by = (key) => (list) => [...list].sort((a, b) => a.data[key] - b.data[key]).map((p) => p.url).join(' ');
  c.addFilter('byOrder', by('order'));
  c.addFilter('byRank', by('rank'));
  return { dir: { input: 'src' } };
};
