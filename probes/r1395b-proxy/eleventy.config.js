const t={v:1}; const w=new Proxy(t,{});
module.exports = (c) => {
c.addFilter('w',()=>w); c.addShortcode('up',()=>{t.v=2;return '';});
return { dir: { input: 'src' } };
};
