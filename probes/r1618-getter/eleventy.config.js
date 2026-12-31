const early = ['a','b','c'].map((t)=>({get t(){return t}}));
module.exports = (c) => {
  c.addFilter('early', () => early);
  c.addShortcode('maybe', (x) => { if (x) { early.reverse(); } return 'flipped'; });
  return { dir: { input: 'src' }, markdownTemplateEngine: 'njk' };
};
