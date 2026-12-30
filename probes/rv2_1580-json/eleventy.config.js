module.exports = (c) => {
c.addFilter('f',(l)=>JSON.stringify(l[0].data.meta));
return { dir: { input: 'src', output: '_site' } };
};
