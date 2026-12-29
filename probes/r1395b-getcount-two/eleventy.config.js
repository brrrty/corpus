let n=0;
module.exports = (c) => {
c.addFilter('w',()=>({get id(){ return ++n; }}));
return { dir: { input: 'src' } };
};
