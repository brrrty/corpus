module.exports = (c) => {
c.addFilter('f',(l)=>{ const m = l[0].data.meta.links; return Object.keys(m).length+String(m)+(m instanceof Map)+m.constructor.name+typeof m.get; });
return { dir: { input: 'src', output: '_site' } };
};
