module.exports = (c) => {
c.addShortcode('s',(l)=>l.length+''+l[0].data.meta.links.size);
return { dir: { input: 'src', output: '_site' } };
};
