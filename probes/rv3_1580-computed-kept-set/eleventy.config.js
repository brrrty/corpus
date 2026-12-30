module.exports = (c) => {
let k; c.addFilter('g',(l)=>l.length);c.addGlobalData('eleventyComputed',{n:(d)=>{ k=d.meta.links; return 'n'; }});c.addShortcode('s',()=>{ k.set('b',2); return 's'; });
return { dir: { input: 'src', output: '_site' } };
};
