const w=['a'];
module.exports = (c) => {
c.addFilter('w',()=>w); c.addShortcode('add',()=>{w.push('b');return '';});
return { dir: { input: 'src' } };
};
