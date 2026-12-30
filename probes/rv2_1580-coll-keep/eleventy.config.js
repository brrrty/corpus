module.exports = (c) => {
let k; c.addCollection('q',(a)=>{ const i=a.getFilteredByTag('post'); k=i[0].data.meta.links; return i; }); c.addFilter('f',(l)=>{ return l.length; }); c.addShortcode('s',()=>{ Map.prototype.set.call(k,'b',2); return 's'; });
return { dir: { input: 'src', output: '_site' } };
};
