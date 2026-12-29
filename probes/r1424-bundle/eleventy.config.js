module.exports = (c) => { c.addBundle("css"); c.addTransform("a", function (s) { return s + "|" + this.url; }); return { dir: { input: "src" } }; };
