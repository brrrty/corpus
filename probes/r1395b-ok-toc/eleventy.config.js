const seen={};
module.exports = (c) => {
c.addFilter('slug',(s)=>{seen[s]=(seen[s]||0)+1;return s+seen[s];}); c.addFilter('hs',(s)=>s.split(',').map(x=>({x})));
return { dir: { input: 'src' } };
};
