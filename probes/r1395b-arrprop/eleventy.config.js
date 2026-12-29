const w=[1]; w.total=1;
module.exports = (c) => {
c.addFilter('w',()=>w); c.addShortcode('up',()=>{w.total=2;return '';});
return { dir: { input: 'src' } };
};
