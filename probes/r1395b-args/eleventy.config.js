const w=['a'];
module.exports = (c) => {
c.addFilter('w',()=>w); c.addFilter('push',(l)=>{l.push('b');return l.length;});
return { dir: { input: 'src' } };
};
