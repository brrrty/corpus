module.exports = (c) => {
  c.addFilter('show', () => '');
  c.addTransform('t', (s) => s + globalThis.K);
  return { dir: { input: 'src', output: '_site' } };
};
