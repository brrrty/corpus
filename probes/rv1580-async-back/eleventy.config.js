module.exports = (c) => {
c.addAsyncFilter("f", async(l)=>{await 1;return {m:l[0].data.meta.links};});
return { dir: { input: 'src', output: '_site' } };
};
