module.exports = (c) => {
c.addFilter('f',function(s){ const m=this.ctx.meta.links; if(!m.has(s)) m.set(s,s+'!'); return m.get(s); });
return { dir: { input: 'src', output: '_site' } };
};
