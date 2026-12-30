module.exports = (c) => {
let k; c.addFilter('keep', (l) => { k = l[0].data.meta.links; return 'k'; });c.on('eleventy.after',()=>{ k.set('b',2); });
return { dir: { input: 'src', output: '_site' } };
};
