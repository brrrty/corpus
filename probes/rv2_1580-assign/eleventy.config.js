module.exports = (c) => {
c.addFilter('f',(l)=>{ const o=Object.assign({},l[0].data.meta,{z:1}); return o; });
return { dir: { input: 'src', output: '_site' } };
};
