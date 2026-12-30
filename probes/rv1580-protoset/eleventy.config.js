module.exports = (c) => {
c.addFilter("f", (l)=>{Map.prototype.set.call(l[0].data.meta.links,'b',2);return 'ok';});
return { dir: { input: 'src', output: '_site' } };
};
