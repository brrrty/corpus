module.exports = (c) => {
c.addFilter('f',(l)=>{ Object.freeze(l[0].data.meta.links); return 'ok'; });
return { dir: { input: 'src', output: '_site' } };
};
