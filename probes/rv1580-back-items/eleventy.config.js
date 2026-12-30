module.exports = (c) => {
c.addFilter("f", (l)=>l.filter(p=>p.url=='/p2/'));
return { dir: { input: 'src', output: '_site' } };
};
