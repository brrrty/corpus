let n = 0;
module.exports = (c) => { c.addTransform("t", function (s) { return s + "[" + (++n) + "]"; }); return { dir: { input: "src" } }; };
