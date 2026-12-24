module.exports = function (d) { return this.highlight("html", "\n" + d.content + "\n", "1") + this.highlight("css", " a{} ", null, false); };
