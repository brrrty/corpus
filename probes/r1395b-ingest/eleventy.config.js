let k;
module.exports = (c) => {
c.addFilter('keep',(l)=>{k=l;return l;}); c.addShortcode('add',()=>{k.push('b');return '';});
return { dir: { input: 'src' } };
};
