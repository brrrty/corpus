const w={t:new Uint8Array([1,2])};
module.exports = (c) => {
c.addFilter('w',()=>w); c.addShortcode('up',()=>{w.t[0]=9;return '';});
return { dir: { input: 'src' } };
};
