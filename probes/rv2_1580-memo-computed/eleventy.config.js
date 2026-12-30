module.exports = (c) => {
c.addGlobalData('eleventyComputed',{n:(d)=>{ const m=d.meta.links; if(!m.has(d.page.url)) m.set(d.page.url,d.page.url+'!'); return m.get(d.page.url); }});
return { dir: { input: 'src', output: '_site' } };
};
