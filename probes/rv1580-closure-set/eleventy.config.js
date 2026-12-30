module.exports = (c) => {
c.addFilter("f", (l)=>({go:()=>{l[0].data.meta.links.set('b',2);return 'ok';}}));
return { dir: { input: 'src', output: '_site' } };
};
