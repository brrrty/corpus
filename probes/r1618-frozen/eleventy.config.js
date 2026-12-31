const early = Object.freeze([{ t: 'a' }, { t: 'b' }, { t: 'c' }]);
module.exports = (c) => {
  c.addFilter('early', () => early);
  c.addShortcode('maybe', (x) => { if (x) { early[0].t='z'; } return 'flipped'; });
  return { dir: { input: 'src' }, markdownTemplateEngine: 'njk' };
};
