let n=0; const w={get f(){ return {g:()=>1}; }, a:1};
module.exports = (c) => {
c.addFilter('w',()=>w); c.addShortcode('up',()=>{n++;return String(n);});
return { dir: { input: 'src' } };
};
