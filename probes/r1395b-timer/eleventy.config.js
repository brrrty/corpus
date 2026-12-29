const w=['a'];
module.exports = (c) => {
c.addFilter('w',()=>{ setTimeout(()=>w.push('b'),1); return w; }); c.addAsyncShortcode('wait',async()=>{await new Promise(r=>setTimeout(r,60));return '';});
return { dir: { input: 'src' } };
};
