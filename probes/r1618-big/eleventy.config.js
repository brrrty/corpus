const early = Array.from({length:700},(_,i)=>({t:i<3?'abc'[i]:'',x:i,y:i}));
module.exports = (c) => {
  c.addFilter('early', () => early);
  c.addShortcode('maybe', (x) => { if (x) { early.unshift(early.splice(2,1)[0]); } return 'flipped'; });
  return { dir: { input: 'src' }, markdownTemplateEngine: 'njk' };
};
