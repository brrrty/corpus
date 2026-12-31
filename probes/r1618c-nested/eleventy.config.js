const early = [{ t: 'a', in: { k: [1, 2] } }];
module.exports = (c) => {
  c.addFilter('early', () => early);
  c.addShortcode('maybe', (x) => { if (x) { early[0].in.k.push(3); } return 'flipped'; });
  return { dir: { input: 'src' }, markdownTemplateEngine: 'njk' };
};
