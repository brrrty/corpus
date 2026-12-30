module.exports = (c) => {
c.addFilter("f", (l)=>String(l.length));
return { dir: { input: 'src', output: '_site' } };
};
