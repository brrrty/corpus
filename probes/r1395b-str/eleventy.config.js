const w=new String('ab');
module.exports = (c) => {
c.addFilter('w',()=>w); c.addShortcode('up',()=>{w.x=2;return '';});
return { dir: { input: 'src' } };
};
