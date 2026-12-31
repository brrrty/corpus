module.exports = (c) => {
  c.addFilter('show', () => String(globalThis.K));
  return { dir: { input: 'src', output: '_site' } };
};
