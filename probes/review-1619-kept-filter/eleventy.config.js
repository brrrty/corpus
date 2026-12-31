const s = require("./k.js"); module.exports = (c) => { c.addFilter("show", () => s.k.url); return { dir: { input: "src" } }; };
