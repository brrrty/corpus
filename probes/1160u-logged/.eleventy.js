module.exports = (c) => { c.addFilter("log", (s) => { console.log("RENDER", s); return ""; }); };
