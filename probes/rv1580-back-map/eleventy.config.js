module.exports = (c) => {
c.addFilter("f", (l)=>l[0].data.meta.links);
return { dir: { input: 'src', output: '_site' } };
};
