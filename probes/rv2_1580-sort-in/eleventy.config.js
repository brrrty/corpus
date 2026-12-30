module.exports = (c) => {
c.addFilter('f',(l)=>[...l].sort((a,b)=>b.url<a.url?-1:1).map(x=>x.url).join());
return { dir: { input: 'src', output: '_site' } };
};
