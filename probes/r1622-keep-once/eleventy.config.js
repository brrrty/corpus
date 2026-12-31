module.exports = (c) => {
  c.addFilter('show', () => String(globalThis.O));
  return { dir: { input: 'src', output: '_site' } };
};
