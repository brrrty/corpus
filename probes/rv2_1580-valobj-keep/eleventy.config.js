module.exports = (c) => {
let k; c.addFilter('f',(l)=>{ k=l; return 'ok'; }); c.addShortcode('s',()=>{ k[0].data.meta.o.v.n=2; return 's'; });
return { dir: { input: 'src', output: '_site' } };
};
