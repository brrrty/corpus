const early = new Map([['a',1],['b',2]]);
module.exports = (c) => {
  c.addFilter('early', () => early);
  c.addShortcode('maybe', (x) => { if (x) { early.set('c',3); } return 'flipped'; });
  return { dir: { input: 'src' }, markdownTemplateEngine: 'njk' };
};
