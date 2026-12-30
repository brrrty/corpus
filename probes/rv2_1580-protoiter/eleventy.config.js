module.exports = (c) => {
c.addFilter('f',(l)=>{ const m = l[0].data.meta.links; let n=0; Map.prototype.forEach.call(m,()=>n++); return n; });
return { dir: { input: 'src', output: '_site' } };
};
