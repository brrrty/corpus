module.exports = (c) => {
c.addFilter('getCollectionItem',(l)=>l.length);
return { dir: { input: 'src', output: '_site' } };
};
