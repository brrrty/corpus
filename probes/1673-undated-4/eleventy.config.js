module.exports = function (c) {
  c.addCollection('shown', (api) => api.getAll().filter((i) => i.data.title));
  return { dir: { input: 'src' } };
};
