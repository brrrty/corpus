module.exports = (c) => {
  c.addCollection('en', (api) => api.getAll().filter((p) => p.data.lang === 'en'));
  c.addCollection('fr', (api) => api.getAll().filter((p) => p.data.lang === 'fr'));
  return { dir: { input: 'src' } };
};
