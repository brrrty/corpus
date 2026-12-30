module.exports = (c) => {
c.addFilter('f',(l)=>l[1]);
return { dir: { input: 'src', output: '_site' } };
};
