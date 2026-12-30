module.exports = (c) => {
c.addFilter('f',(l)=>{ l[0].data.meta.o.v.n=2; return 'ok'; });
return { dir: { input: 'src', output: '_site' } };
};
