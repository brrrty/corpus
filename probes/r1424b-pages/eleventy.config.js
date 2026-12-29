module.exports = (c) => { c.addTransform("a", function (s) { return s + "|" + this.url + " " + this.baseHref; }); return { dir: { input: "src" } }; };
