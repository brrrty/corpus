let n=0; let m; const w={get v(){ return m ??= {n:++n}; }};
module.exports = (c) => {
c.addFilter('w',()=>w); c.addFilter('n',()=>n);
return { dir: { input: 'src' } };
};
