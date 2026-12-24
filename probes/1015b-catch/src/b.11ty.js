module.exports = function () { try { return this.highlight("markdown", "---\ntitle: x\n---\n# Hi"); } catch (e) { return "caught"; } };
