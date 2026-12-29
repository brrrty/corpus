const w=[{t:'a'},{t:'b'}];
module.exports = (c) => {
c.addFilter('w',()=>w); c.addFilter('hash',(x)=>{x._h ??= x.t+'#'; return x._h;});
return { dir: { input: 'src' } };
};
