let n=0; const w={get now(){ return performance.now(); }, a:1};
module.exports = (c) => {
c.addFilter('w',()=>w); c.addShortcode('up',()=>{n++;return String(n);});
return { dir: { input: 'src' } };
};
