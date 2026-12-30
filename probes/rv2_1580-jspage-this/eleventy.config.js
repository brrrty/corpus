module.exports = (c) => {
c.addFilter('g',(l)=>{ l[0].data.meta.links.set('b',2); return l.length; });
return { dir: { input: 'src', output: '_site' } };
};
