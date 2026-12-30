module.exports = (c) => {
c.addFilter('f',(l)=>({i:l[0].data.meta.links}));
return { dir: { input: 'src', output: '_site' } };
};
