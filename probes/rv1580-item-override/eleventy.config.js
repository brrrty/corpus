module.exports = (c) => {
c.addFilter('getCollectionItem',(l)=>String(l[0].data.meta.links.size));
return { dir: { input: 'src', output: '_site' } };
};
