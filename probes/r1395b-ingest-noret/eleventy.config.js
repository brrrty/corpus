let k;
module.exports = (c) => {
c.addShortcode('keep',(l)=>{k=l;return '';}); c.addShortcode('add',()=>{k.push('b');return '';});
return { dir: { input: 'src' } };
};
