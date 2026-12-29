module.exports = (c) => {
  c.addCollection('all2', (api) => api.getAll().filter((p) => p.data.menu));
  return { dir: { input: 'src' } };
};
