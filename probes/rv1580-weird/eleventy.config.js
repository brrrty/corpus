module.exports = (c) => {
c.addFilter("f", (l)=>{const m=l[0].data.meta.links;m.get=()=>'mine';return m.get('a');});
return { dir: { input: 'src', output: '_site' } };
};
