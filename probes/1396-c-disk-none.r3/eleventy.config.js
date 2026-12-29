module.exports = (c) => {
  let k = 0;
  c.addFilter('names', (x) => Object.keys(x).join(','));

  return { dir: { input: 'src' } };
};
