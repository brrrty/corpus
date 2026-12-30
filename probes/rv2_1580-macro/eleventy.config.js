module.exports = (c) => {
c.addFilter('f',(l)=>l.length);
return { dir: { input: 'src', output: '_site' } };
};
