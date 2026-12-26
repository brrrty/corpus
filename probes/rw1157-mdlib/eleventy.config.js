module.exports = (c) => {
  c.amendLibrary('md', (m) => m.set({ breaks: true, typographer: true }));
  return { dir: { input: 'src' } };
};
