module.exports = (c) => {
c.addFilter("f", (m)=>({...m,z:1}));
return { dir: { input: 'src', output: '_site' } };
};
