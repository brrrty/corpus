let n=0;
module.exports = (c) => {
c.addFilter('w',()=>({get v(){ n++; return 'x'; }})); c.addFilter('n',()=>n);
return { dir: { input: 'src' } };
};
