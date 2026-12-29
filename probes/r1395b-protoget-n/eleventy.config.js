let n=1; class C{ get v(){return n;} } const w=new C();
module.exports = (c) => {
c.addFilter('w',()=>w); c.addShortcode('up',()=>{n++;return '';});
return { dir: { input: 'src' } };
};
