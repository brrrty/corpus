const w={a:NaN,b:-0,c:undefined,d:null}; let n=0;
module.exports = (c) => {
c.addFilter('w',()=>w); c.addShortcode('up',()=>{n++;return String(n);});
return { dir: { input: 'src' } };
};
