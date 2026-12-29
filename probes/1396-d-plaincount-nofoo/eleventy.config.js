module.exports = (c) => {
  let k = 0;
  c.addFilter('names', (x) => Object.keys(x).join(','));
  c.addFilter('cnt', (x) => x + (++k));
  return { dir: { input: 'src' } };
};
