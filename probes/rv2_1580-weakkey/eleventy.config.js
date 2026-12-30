module.exports = (c) => {
const w=new WeakMap(); c.addFilter('f',(l)=>{ const m=l[0].data.meta.links; const n=(w.get(m)||0)+1; w.set(m,n); return n; });
return { dir: { input: 'src', output: '_site' } };
};
