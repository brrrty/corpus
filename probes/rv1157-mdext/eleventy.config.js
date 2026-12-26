module.exports = (c) => {
  c.addExtension('md', { compile: (s) => async () => `MYMD ${s}` });
  return { dir: { input: 'src' } };
};
