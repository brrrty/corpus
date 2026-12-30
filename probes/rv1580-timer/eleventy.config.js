module.exports = (c) => {
c.addFilter("f", (l)=>{setTimeout(()=>l[0].data.meta.links.set('b',2),0);return 'ok';});
return { dir: { input: 'src', output: '_site' } };
};
