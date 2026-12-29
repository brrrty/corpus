let n=0; const w={get v(){ n++; return 'x'; }};
module.exports = (c) => {
c.addFilter('w',()=>w); c.addFilter('n',()=>n);
return { dir: { input: 'src' } };
};
