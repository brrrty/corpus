const w={a:1};
module.exports = (c) => {
c.addFilter('w',()=>w); c.addShortcode('del',()=>{delete w.a;return '';});
return { dir: { input: 'src' } };
};
