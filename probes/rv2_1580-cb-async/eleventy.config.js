module.exports = (c) => {
c.addNunjucksAsyncFilter('f',(l,cb)=>{ setTimeout(()=>cb(null,l.length),1); });
return { dir: { input: 'src', output: '_site' } };
};
