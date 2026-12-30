module.exports = (c) => {
c.addFilter("f", function(l){return this.ctx.meta.links.get('a')+l.length;});
return { dir: { input: 'src', output: '_site' } };
};
