module.exports = (c) => {
c.addFilter("f", (l)=>{l[0].data.meta.links.x=5;return 'ok';});
return { dir: { input: 'src', output: '_site' } };
};
