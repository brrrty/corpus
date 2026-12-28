module.exports = (c) => {
  c.addCollection('a', (api) => {
    const l = api.getFilteredByTag('post');
    for (const p of l) { p.k = 1; p.data.dk = 1; }
    try { l[0].templateContent; } catch (e) {} return l;
  });
  return { dir: { input: 'src' } };
};
