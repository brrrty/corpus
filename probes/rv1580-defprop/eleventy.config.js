module.exports = (c) => {
c.addFilter("f", (l)=>{Object.defineProperty(l[0].data.meta.links,'x',{value:5,enumerable:true});return 'ok';});
return { dir: { input: 'src', output: '_site' } };
};
