const w=['a'];
module.exports = (c) => {
c.addFilter('w',()=>w); c.addShortcode('go',()=>{setTimeout(()=>w.push('b'),5);return '';}); c.addAsyncShortcode('wait',async()=>{await new Promise(r=>setTimeout(r,60));return '';});
return { dir: { input: 'src' } };
};
