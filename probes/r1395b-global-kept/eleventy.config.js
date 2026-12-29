const w=['a'];
module.exports = (c) => {
c.addNunjucksGlobal('g',()=>w); c.addNunjucksGlobal('obj',w); c.addShortcode('add',()=>{w.push('b');return '';});
return { dir: { input: 'src' } };
};
