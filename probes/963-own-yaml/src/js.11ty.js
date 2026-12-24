const front = "---\ntitle: x\n---\n";
module.exports = function () { return [this.highlight("markdown", front), this.highlight("yaml", "a: 1"), this.highlight("markdown", front)].join("<hr>"); };
