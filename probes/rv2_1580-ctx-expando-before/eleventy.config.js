module.exports = (c) => {
c.addFilter('g',(l)=>l.length); c.addFilter('f',function(s){ this.ctx.meta.links.x=5; return s; });
return { dir: { input: 'src', output: '_site' } };
};
