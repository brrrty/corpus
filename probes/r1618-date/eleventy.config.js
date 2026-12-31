const early = [{t:'a',d:new Date(1)},{t:'b',d:new Date(2)},{t:'c',d:new Date(3)}];
module.exports = (c) => {
  c.addFilter('early', () => early);
  c.addShortcode('maybe', (x) => { if (x) { early.reverse(); } return 'flipped'; });
  return { dir: { input: 'src' }, markdownTemplateEngine: 'njk' };
};
