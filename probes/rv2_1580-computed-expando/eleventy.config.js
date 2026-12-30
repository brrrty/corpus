module.exports = (c) => {
c.addFilter('g',(l)=>l.length); c.addGlobalData('eleventyComputed',{n:(d)=>{ d.meta.links.x=5; return 'n'; }});
return { dir: { input: 'src', output: '_site' } };
};
