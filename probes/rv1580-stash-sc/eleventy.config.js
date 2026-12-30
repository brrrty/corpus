module.exports = (c) => {
let k;c.addFilter("f", (l)=>{k=l;return 'k';});c.addShortcode('g',()=>{k[0].data.meta.links.set('b',2);return 'g';});
return { dir: { input: 'src', output: '_site' } };
};
