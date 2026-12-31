module.exports = (c) => {
  c.addFilter('show', () => '');
  return { dir: { input: 'src', output: '_site' } };
};
