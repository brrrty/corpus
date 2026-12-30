module.exports = (c) => {
c.addFilter("f", (m)=>String(m.links.size));
return { dir: { input: 'src', output: '_site' } };
};
