module.exports = (c) => {
c.addFilter('f',(l)=>{ const o=l[0].data.meta.o; return Object.keys(o).length; });
return { dir: { input: 'src', output: '_site' } };
};
