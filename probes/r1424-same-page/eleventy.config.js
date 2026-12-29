let seen = [];
module.exports = (c) => { c.addTransform("a", function (s) { this.page.mark = (this.page.mark || 0) + 1; return s + "|" + this.page.mark; }); return { dir: { input: "src" } }; };
