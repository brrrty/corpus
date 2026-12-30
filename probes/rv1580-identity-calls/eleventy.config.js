module.exports = (c) => {
let k;c.addFilter("f", (l)=>{const m=l[0].data.meta.links;const s=k===undefined||k===m;k=m;return String(s);});
return { dir: { input: 'src', output: '_site' } };
};
