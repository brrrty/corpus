module.exports = function (d) { return this.highlight("markdown", "---\ntitle: x\n---\n# Hi") + d.content; };
