module.exports = (c) => {
c.addFilter("f", (l)=>Map.prototype.get.call(l[0].data.meta.links,'a'));
return { dir: { input: 'src', output: '_site' } };
};
