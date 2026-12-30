module.exports = (c) => {
c.addFilter('f',(l)=>({i:l[0].data.meta.links})); c.addFilter('g',(o)=>{ o.i.set('b',2); return 'g'; });
return { dir: { input: 'src', output: '_site' } };
};
