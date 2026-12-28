module.exports = (c) => {
  c.addCollection('a', (api) => {
    const l = api.getFilteredByTag('post');
    for (const p of l) { p.k = 1; p.data.dk = 1; }
    const r = [...l]; r.z = () => 1; return r;
  });
  return { dir: { input: 'src' } };
};
