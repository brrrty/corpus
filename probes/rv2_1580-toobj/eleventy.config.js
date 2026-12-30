module.exports = (c) => {
c.addFilter('f',(l)=>{ const m = l[0].data.meta.links; return Object.fromEntries(m).a; });
return { dir: { input: 'src', output: '_site' } };
};
