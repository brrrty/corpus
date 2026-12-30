module.exports = (c) => {
c.addFilter("f", (l)=>String(require('util').isDeepStrictEqual(l[0].data.meta.links,new Map([['a','1']]))));
return { dir: { input: 'src', output: '_site' } };
};
