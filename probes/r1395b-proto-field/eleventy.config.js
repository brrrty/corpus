const base={v:1}; const w=Object.create(base);
module.exports = (c) => {
c.addFilter('w',()=>w); c.addShortcode('up',()=>{base.v=2;return '';});
return { dir: { input: 'src' } };
};
