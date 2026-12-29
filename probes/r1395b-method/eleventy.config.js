let n=1; const w={v(){return n;}};
module.exports = (c) => {
c.addFilter('w',()=>w); c.addShortcode('up',()=>{n++;return '';});
return { dir: { input: 'src' } };
};
