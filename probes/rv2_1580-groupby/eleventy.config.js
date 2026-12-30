module.exports = (c) => {
c.addFilter('f',(l)=>Object.keys(Object.groupBy(l,x=>x.url)).join());
return { dir: { input: 'src', output: '_site' } };
};
