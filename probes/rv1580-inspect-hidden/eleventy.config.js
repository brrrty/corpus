module.exports = (c) => {
c.addFilter("f", (l)=>require('util').inspect(l[0].data.meta.links,{showHidden:true}));
return { dir: { input: 'src', output: '_site' } };
};
