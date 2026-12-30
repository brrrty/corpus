module.exports = (c) => {
c.addFilter("f", (l)=>String(new Set(l.map(p=>p.data.meta.links)).size));
return { dir: { input: 'src', output: '_site' } };
};
