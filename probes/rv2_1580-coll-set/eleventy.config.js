module.exports = (c) => {
c.addCollection('q',(a)=>{ const i=a.getFilteredByTag('post'); i[0].data.meta.links.set('b',2); return i; }); c.addFilter('f',(l)=>l.length);
return { dir: { input: 'src', output: '_site' } };
};
