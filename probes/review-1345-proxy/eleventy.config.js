module.exports = (c) => {
  c.addCollection('a', (api) => {
    const l = api.getFilteredByTag('post');
    for (const p of l) { p.k = 1; p.data.dk = 1; }
    return l.map((p) => new Proxy(p, {}));
  });
  return { dir: { input: 'src' } };
};
