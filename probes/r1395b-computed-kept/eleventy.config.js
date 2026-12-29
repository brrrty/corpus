const w=['a'];
module.exports = (c) => {
c.addGlobalData('eleventyComputed',{l:()=>w}); c.addShortcode('add',()=>{w.push('b');return '';});
return { dir: { input: 'src' } };
};
