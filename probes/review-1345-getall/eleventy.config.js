module.exports = (c) => {
  c.addCollection('a', (api) => {
    const l = api.getAll().filter((p) => p.data.tags);
    for (const p of l) { p.k = 1; p.data.dk = 1; }
    return l;
  });
  return { dir: { input: 'src' } };
};
