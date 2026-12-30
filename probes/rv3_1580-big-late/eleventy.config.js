module.exports = (c) => {
let k; c.addFilter('f',(l)=>{ k=l[0].data.meta.links; return l.length; }); c.addShortcode('s',()=>{ Map.prototype.set.call(k,'b',2); return 's'; });
return { dir: { input: 'src', output: '_site' } };
};
