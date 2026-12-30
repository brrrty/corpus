module.exports = (c) => {
let k; c.addCollection('q',(a)=>{ const i=a.getFilteredByTag('post'); k=i[0].data.meta.links; return i; });c.addFilter('g',(l)=>l.length);c.addShortcode('s',()=>{ k.set('b',2); return 's'; });
return { dir: { input: 'src', output: '_site' } };
};
