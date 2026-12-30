module.exports = (c) => {
c.addFilter("f", function(l){this.ctx.meta.links.set('b',2);return 'ok';});
return { dir: { input: 'src', output: '_site' } };
};
