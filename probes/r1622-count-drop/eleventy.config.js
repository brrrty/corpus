module.exports = (c) => {
  let n = 0; c.addFilter('show', () => ++n);
  return { dir: { input: 'src', output: '_site' } };
};
