module.exports = (c) => {
c.addFilter("f", (l)=>require('util').inspect(l[0].data.meta.links)+JSON.stringify(l[0].data.meta)+Object.keys(l[0].data.meta.links).length+String(l[0].data.meta.links)+(l[0].data.meta.links instanceof Map));
return { dir: { input: 'src', output: '_site' } };
};
