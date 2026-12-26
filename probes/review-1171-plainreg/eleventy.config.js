const reg = [];
module.exports = (c) => { c.addFilter("reg", (t) => { reg.push({ name: t }); return reg; }); return { dir: { input: "src" } }; };
