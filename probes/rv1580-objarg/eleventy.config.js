module.exports = (c) => {
c.addFilter("f", (m)=>Object.keys(m).join());
return { dir: { input: 'src', output: '_site' } };
};
