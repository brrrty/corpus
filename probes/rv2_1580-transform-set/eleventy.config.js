module.exports = (c) => {
let k; c.addFilter('keep', (l) => { k = l[0].data.meta.links; return 'k'; });c.addTransform('t',(x)=>{ if(k) k.set('b',2); return x; });
return { dir: { input: 'src', output: '_site' } };
};
