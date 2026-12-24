module.exports = { data: { eleventyComputed: { shown: function () { return this.highlight("markdown", "---\ntitle: x\n---\n# Hi"); } } }, render: (d) => d.shown };
