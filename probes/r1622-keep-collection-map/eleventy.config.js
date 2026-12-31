module.exports = (c) => {
  c.addFilter('show', () => JSON.stringify([...(globalThis.M || [])]));
  return { dir: { input: 'src', output: '_site' } };
};
