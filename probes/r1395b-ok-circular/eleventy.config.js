const a={n:1}; a.self=a; let n=0;
module.exports = (c) => {
c.addFilter('w',()=>a); c.addShortcode('up',()=>{n++;return String(n);});
return { dir: { input: 'src' } };
};
