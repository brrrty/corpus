module.exports = (c) => {
let k; c.addFilter('keep', (l) => { k = l[0].data.meta.links; return 'k'; });c.on('eleventy.after',()=>{ console.log(k.size); });
return { dir: { input: 'src', output: '_site' } };
};
