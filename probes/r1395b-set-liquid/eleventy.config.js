const w=new Set(['a']);
module.exports = (c) => {
c.addFilter('w',()=>w); c.addShortcode('add',()=>{w.add('b');return '';});
return { dir: { input: 'src' } };
};
