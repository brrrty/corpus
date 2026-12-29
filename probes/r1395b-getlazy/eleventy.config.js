let n=0; const w={get v(){ const x={n:++n}; Object.defineProperty(this,'v',{value:x,enumerable:true}); return x; }};
module.exports = (c) => {
c.addFilter('w',()=>w); c.addFilter('n',()=>n);
return { dir: { input: 'src' } };
};
