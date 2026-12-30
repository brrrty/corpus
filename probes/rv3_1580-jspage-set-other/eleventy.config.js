module.exports = (c) => {
c.addFilter('g',(l)=>l.length);
return { dir: { input: 'src', output: '_site' } };
};
