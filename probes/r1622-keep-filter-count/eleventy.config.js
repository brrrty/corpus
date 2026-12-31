module.exports = (c) => {
  let n = 0; c.addFilter('show', () => ++n + String(globalThis.K));
  return { dir: { input: 'src', output: '_site' } };
};
