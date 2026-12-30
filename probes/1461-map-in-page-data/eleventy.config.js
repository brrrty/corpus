module.exports = (c) => { c.addFilter("head", (l, n) => l.slice(0, n)); return { dir: { input: "src", output: "_site" } }; };
