const shared = { n: 0 };
module.exports = (c) => { c.addFilter("bump", (x) => { shared.n++; return x; }); global.sharedOne = shared; return { dir: { input: "src" } }; };
