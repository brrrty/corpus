const w=['a'];
module.exports = (c) => {
c.addFilter('w',()=>w); c.addFilter('add',(x)=>{w.push(x);return w;});
return { dir: { input: 'src' } };
};
