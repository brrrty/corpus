const w=Buffer.from('ab');
module.exports = (c) => {
c.addFilter('w',()=>w); c.addShortcode('up',()=>{w[0]=99;return '';});
return { dir: { input: 'src' } };
};
