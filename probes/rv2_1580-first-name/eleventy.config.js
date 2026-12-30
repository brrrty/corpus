module.exports = (c) => {
c.addFilter('first',(l)=>l.length);
return { dir: { input: 'src', output: '_site' } };
};
