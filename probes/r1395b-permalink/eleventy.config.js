const w=['a'];
module.exports = (c) => {
c.addFilter('w',()=>w); c.addFilter('add',(x)=>{w.push('b');return x;});
return { dir: { input: 'src' } };
};
