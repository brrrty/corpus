module.exports = (c) => {
let k; c.addFilter('g',(l)=>l.length); c.addFilter('f',function(s){ k=this.ctx.meta.links; return s; }); c.addShortcode('s',()=>{ Map.prototype.set.call(k,'b',2); return 's'; });
return { dir: { input: 'src', output: '_site' } };
};
