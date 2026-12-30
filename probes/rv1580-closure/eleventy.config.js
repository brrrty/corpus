module.exports = (c) => {
c.addFilter("f", (l)=>({count:()=>l[0].data.meta.links.size}));
return { dir: { input: 'src', output: '_site' } };
};
