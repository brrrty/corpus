module.exports = (c) => {
c.addFilter("f", (l)=>String(Object.getOwnPropertyNames(l[0].data.meta.links).length));
return { dir: { input: 'src', output: '_site' } };
};
