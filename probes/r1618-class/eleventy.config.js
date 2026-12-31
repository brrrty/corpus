const early = (()=>{class P{constructor(t){this.t=t}} return [new P('a'),new P('b'),new P('c')]})();
module.exports = (c) => {
  c.addFilter('early', () => early);
  c.addShortcode('maybe', (x) => { if (x) { early.reverse(); } return 'flipped'; });
  return { dir: { input: 'src' }, markdownTemplateEngine: 'njk' };
};
