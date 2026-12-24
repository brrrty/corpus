module.exports = { data: { permalink: false, eleventyComputed: { shown: function () { return this.highlight("yaml", "a: 1"); } } }, render: () => 'a' };
