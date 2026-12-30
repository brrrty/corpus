module.exports = (c) => {
c.addNunjucksAsyncFilter('f',(l,cb)=>{ setTimeout(()=>{ l[0].data.meta.links.set('b',2); cb(null,l.length); },1); });
return { dir: { input: 'src', output: '_site' } };
};
