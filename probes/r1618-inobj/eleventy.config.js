const early = [{ t: 'a' }, { t: 'b' }, { t: 'c' }];
module.exports = (c) => {
  c.addFilter('early', () => ({l: early}));
  c.addShortcode('maybe', (x) => { if (x) { early.reverse(); } return 'flipped'; });
  return { dir: { input: 'src' }, markdownTemplateEngine: 'njk' };
};
