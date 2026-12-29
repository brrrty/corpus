const w={a:1,get b(){throw new Error('no');}}; let n=0;
module.exports = (c) => {
c.addFilter('w',()=>w); c.addShortcode('up',()=>{n++;return String(n);});
return { dir: { input: 'src' } };
};
